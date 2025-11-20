
'use client';

import { useParams, useRouter } from "next/navigation";
import { useDoc, useFirestore, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase";
import { doc, getDoc, runTransaction } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Package } from "lucide-react";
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

const editLoadSchema = z.object({
    status: z.enum(['disponível', 'em_transito', 'entregue', 'cancelada'], { required_error: "Selecione um status." }),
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

    const { data: load, isLoading } = useDoc(loadDocRef);

    const form = useForm<EditLoadFormValues>({
        resolver: zodResolver(editLoadSchema),
    });
    
    useEffect(() => {
        if (load) {
            form.reset({ status: load.status });
        }
    }, [load, form]);

    const onSubmit = async (data: EditLoadFormValues) => {
        if (!firestore || !loadDocRef || !load) return;

        try {
            await runTransaction(firestore, async (transaction) => {
                const currentLoadDoc = await transaction.get(loadDocRef);
                if (!currentLoadDoc.exists()) {
                    throw "Load does not exist!";
                }

                const currentLoadData = currentLoadDoc.data();
                const previousStatus = currentLoadData.status;

                // Update the load status
                transaction.update(loadDocRef, { status: data.status });

                // If status changed to 'entregue' and it wasn't 'entregue' before, credit Fretecash
                if (data.status === 'entregue' && previousStatus !== 'entregue' && currentLoadData.driverId) {
                    const driverRef = doc(firestore, 'users', currentLoadData.driverId);
                    const driverDoc = await transaction.get(driverRef);

                    if (driverDoc.exists()) {
                        const driverData = driverDoc.data();
                        const currentBalance = driverData.freteCashBalance || 0;
                        
                        // Rule: 200 Fretecash for every R$1000 of freight value
                        const fretecashEarned = Math.floor(currentLoadData.value / 1000) * 200;

                        if (fretecashEarned > 0) {
                            const newBalance = currentBalance + fretecashEarned;
                            transaction.update(driverRef, { freteCashBalance: newBalance });
                        }
                    }
                }
            });

            toast({
                title: "Carga atualizada!",
                description: `O status da carga foi alterado para: ${data.status}.`,
            });
            router.push('/admin/dashboard/loads');
        } catch (e) {
            console.error("Transaction failed: ", e);
            toast({
                variant: 'destructive',
                title: "Erro ao atualizar",
                description: "Não foi possível atualizar a carga. Tente novamente.",
            });
        }
    };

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
                    <CardDescription>Altere o status da carga ID: {id}</CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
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
                <CardContent className="space-y-4">
                     <Skeleton className="h-10 w-full" />
                </CardContent>
                <CardFooter>
                     <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        </>
    )
}
