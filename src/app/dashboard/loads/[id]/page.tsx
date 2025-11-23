
'use client';

import { useParams, useRouter } from "next/navigation";
import { useDoc, useFirestore, useMemoFirebase, useCollection } from "@/firebase";
import { doc, collection, query, orderBy, Timestamp } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, ArrowLeft, Calendar, CheckCircle, Package, Truck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useDoc as useUserDoc } from "@/firebase/firestore/use-doc";
import type { LoadUpdate } from "@/components/LoadCard";

const formatCurrency = (value: number) => {
    if (typeof value !== 'number') return '';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
};

const formatDate = (timestamp: any, format: 'full' | 'short' = 'short') => {
    if (!timestamp) return '...';
    const date = timestamp instanceof Timestamp ? timestamp.toDate() : new Date(timestamp);
    if (format === 'full') {
         return date.toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' });
    }
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};


const TimelineItem = ({ update, isLast }: { update: LoadUpdate, isLast: boolean }) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className={`rounded-full h-4 w-4 flex items-center justify-center ${isLast ? 'bg-primary' : 'bg-muted'}`}>
         {isLast && <div className="h-2 w-2 rounded-full bg-primary-foreground"></div>}
      </div>
      <div className={`w-px flex-grow ${isLast ? 'bg-transparent' : 'bg-border'}`}></div>
    </div>
    <div className={`pb-8 ${isLast ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
      <p className="font-bold">{update.location}</p>
      <p className="text-sm">{update.situation}</p>
      <p className="text-xs mt-1">{formatDate(update.timestamp, 'full')}h</p>
    </div>
  </div>
);


export default function LoadTrackingPage() {
    const params = useParams();
    const router = useRouter();
    const firestore = useFirestore();

    const id = typeof params.id === 'string' ? params.id : null;

    const loadDocRef = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'loads', id);
    }, [firestore, id]);
    
    const { data: load, isLoading: isLoadLoading } = useDoc(loadDocRef);

    const driverDocRef = useMemoFirebase(() => {
        if (!firestore || !load?.driverId) return null;
        return doc(firestore, 'users', load.driverId);
    }, [firestore, load?.driverId]);

    const { data: driver } = useUserDoc(driverDocRef);

    const updatesQuery = useMemoFirebase(() => {
        if (!firestore || !id) return null;
        return query(collection(firestore, `loads/${id}/updates`), orderBy('timestamp', 'desc'));
    }, [firestore, id]);

    const { data: updates, isLoading: areUpdatesLoading } = useCollection(updatesQuery);
    
    const isLoading = isLoadLoading || areUpdatesLoading;

    if (isLoading) {
        return <LoadTrackingSkeleton />;
    }
    
    if (!load) {
        return (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
                <div className="flex flex-col items-center gap-1 text-center">
                    <AlertCircle className="h-12 w-12 text-muted-foreground" />
                    <h3 className="text-2xl font-bold tracking-tight mt-4">Carga não encontrada</h3>
                    <p className="text-sm text-muted-foreground">A carga que você está tentando rastrear não foi encontrada.</p>
                     <Button variant="outline" className="mt-4" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2"/>
                        Voltar
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <>
             <div className="flex items-center mb-4">
                 <Button variant="outline" size="sm" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="flex items-center text-2xl">
                                        <Truck className="mr-4 text-primary"/>
                                        {load.origin} &rarr; {load.destination}
                                    </CardTitle>
                                    <CardDescription className="mt-2">ID do Frete: {load.id}</CardDescription>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">{formatCurrency(load.value)}</p>
                                    <p className="text-sm text-muted-foreground">{load.weight.toLocaleString('pt-BR')} kg</p>
                                </div>
                            </div>
                        </CardHeader>
                    </Card>
                     {driver && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-xl">Motorista Responsável</CardTitle>
                            </CardHeader>
                            <CardContent className="flex items-center gap-4">
                                <User className="h-8 w-8 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold">{driver.name}</p>
                                    <p className="text-sm text-muted-foreground">{driver.email}</p>
                                </div>
                            </CardContent>
                        </Card>
                     )}
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">Linha do Tempo da Viagem</CardTitle>
                        <CardDescription>O histórico de atualizações enviadas pelo motorista.</CardDescription>
                    </CardHeader>
                     <CardContent>
                        {updates && updates.length > 0 ? (
                            <div className="relative">
                                {updates.map((update, index) => (
                                    <TimelineItem key={update.id} update={update} isLast={index === 0} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center text-muted-foreground py-8">
                                <p>Nenhuma atualização de status foi enviada ainda.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

function LoadTrackingSkeleton() {
    return (
         <>
             <div className="flex items-center mb-4">
                 <Skeleton className="h-9 w-24" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                     <Skeleton className="h-8 w-80 mb-2" />
                                     <Skeleton className="h-4 w-48" />
                                </div>
                                <div className="text-right space-y-2">
                                     <Skeleton className="h-7 w-24 ml-auto" />
                                     <Skeleton className="h-4 w-16 ml-auto" />
                                </div>
                            </div>
                        </CardHeader>
                    </Card>
                    <Card>
                         <CardHeader>
                             <Skeleton className="h-6 w-56" />
                         </CardHeader>
                         <CardContent className="flex items-center gap-4">
                              <Skeleton className="h-8 w-8 rounded-full" />
                            <div className="space-y-2">
                                 <Skeleton className="h-5 w-40" />
                                 <Skeleton className="h-4 w-48" />
                            </div>
                         </CardContent>
                    </Card>
                </div>
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-64 mt-2" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

    