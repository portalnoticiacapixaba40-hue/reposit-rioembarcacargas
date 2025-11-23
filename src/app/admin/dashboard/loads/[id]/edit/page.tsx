
'use client';

import { useParams, useRouter } from "next/navigation";
import { useDoc, useFirestore, useMemoFirebase, useCollection, runTransactionNonBlocking } from "@/firebase";
import { doc, getDoc, runTransaction, collection, query, where, serverTimestamp } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Package, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";

const editLoadSchema = z.object({
    status: z.enum(['disponível', 'em_transito', 'entregue', 'cancelada'], { required_error: "Selecione um status." }),
    driverId: z.string().optional(),
});

type EditLoadFormValues = z.infer<typeof editLoadSchema>;

export default function EditLoadPage() {
    const params = useParams();
    const router = useRouter();
    const firestore = useFirestore();
    const { toast } = useToast();

    const id = typeof params.id === 'string' ? params.id : null;

    const loadDocRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'loads', id);
    }, [firestore, id]);

    const driversQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'users'), where('role', '==', 'driver'));
    }, [firestore]);

    const { data: load, isLoading: isLoadLoading } = useDoc(loadDocRef);
    const { data: drivers, isLoading: areDriversLoading } = useCollection(driversQuery);

    const form = useForm<EditLoadFormValues>({
        resolver: zodResolver(editLoadSchema),
    });
    
    useEffect(() => {
        if (load) {
            form.reset({ status: load.status, driverId: load.driverId || 'none' });
        }
    }, [load, form]);

    const onSubmit = async (data: EditLoadFormValues) => {
        if (!firestore || !loadDocRef || !load) return;

        const transactionLogic = async (transaction: any) => {
            const currentLoadDoc = await transaction.get(loadDocRef);
            if (!currentLoadDoc.exists()) {
                throw "Load does not exist!";
            }

            const currentLoadData = currentLoadDoc.data();
            const previousStatus = currentLoadData.status;

            const updatePayload: any = {
                status: data.status,
            };

            // If a driverId is provided (and it's different), update it.
            if (data.driverId && data.driverId !== 'none') {
                updatePayload.driverId = data.driverId;
            } else {
                updatePayload.driverId = null; // Remove driver if 'none' is selected
            }

            // If status changed to 'entregue' and it wasn't 'entregue' before, credit Fretecash
            if (data.status === 'entregue' && previousStatus !== 'entregue' && updatePayload.driverId) {
                const driverRef = doc(firestore, 'users', updatePayload.driverId);
                const driverDoc = await transaction.get(driverRef);

                if (driverDoc.exists()) {
                    const driverData = driverDoc.data();
                    const currentBalance = driverData.freteCashBalance || 0;
                    
                    const fretecashEarned = Math.floor(currentLoadData.value / 1000) * 200;

                    if (fretecashEarned > 0) {
                        const newBalance = currentBalance + fretecashEarned;
                        transaction.update(driverRef, { freteCashBalance: newBalance });
                        
                        // Create a transaction record
                        const transactionRef = collection(firestore, 'transactions');
                        const transactionData = {
                            loadId: load.id,
                            companyId: load.companyId,
                            driverId: updatePayload.driverId,
                            value: currentLoadData.value,
                            fee: currentLoadData.value * 0.018,
                            finalValue: currentLoadData.value - (currentLoadData.value * 0.018),
                            status: 'completed',
                            paymentMethod: 'Fretecash',
                            createdAt: serverTimestamp(),
                        };
                         // This will be part of the atomic transaction
                        addDocumentNonBlocking(transactionRef, transactionData);
                    }
                }
            }
            
            // Update the load document
            transaction.update(loadDocRef, updatePayload);
        };

        // Use the non-blocking transaction runner
        runTransactionNonBlocking(firestore, transactionLogic);

        toast({
            title: "Carga atualizada!",
            description: `As informações da carga foram salvas com sucesso.`,
        });
        
        router.push('/admin/dashboard/loads');
    };

    const isLoading = isLoadLoading || areDriversLoading;

    if (isLoading) {
        return <EditLoadSkeleton />;
    }

    if (!load) {
        return (
            <div className="flex flex-1 justify-center items-center">
                <Card className="w-full max-w-md text-center p-8">
                    <CardTitle>Carga não encontrada</CardTitle>
                    <Button variant="outline" className="mt-6" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Voltar
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center mb-4">
                 <Button variant="outline" size="sm" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
            </div>
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                        <Package className="w-8 h-8 text-primary" />
                        <span>Editar Carga</span>
                    </CardTitle>
                    <CardDescription>Altere o status e atribua um motorista para a carga ID: {id}</CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-6">
                           <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Status da Carga</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                    <SelectValue placeholder="Selecione o novo status" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="disponível">Disponível</SelectItem>
                                    <SelectItem value="em_transito">Em Trânsito</SelectItem>
                                    <SelectItem value="entregue">Entregue</SelectItem>
                                    <SelectItem value="cancelada">Cancelada</SelectItem>
                                </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="driverId"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Atribuir Motorista (Opcional)</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione um motorista" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="none">Nenhum</SelectItem>
                                    {drivers?.map(driver => (
                                        <SelectItem key={driver.id} value={driver.id}>{driver.name}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                         />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </>
    )
}

function EditLoadSkeleton() {
    return (
        <>
             <div className="flex items-center mb-4">
                 <Skeleton className="h-9 w-24" />
            </div>
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <Skeleton className="w-8 h-8 rounded-full" />
                         <Skeleton className="h-8 w-48" />
                    </div>
                     <Skeleton className="h-4 w-64 mt-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                     <Skeleton className="h-10 w-full" />
                     <Skeleton className="h-10 w-full" />
                </CardContent>
                <CardFooter>
                     <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        </>
    )
}
