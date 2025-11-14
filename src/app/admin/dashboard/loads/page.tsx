'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, Timestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const formatDate = (timestamp: any) => {
    if (timestamp instanceof Timestamp) {
        return timestamp.toDate().toLocaleDateString('pt-BR');
    }
    return '...';
}

const formatCurrency = (value: number) => {
    if (typeof value !== 'number') return '';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

const statusVariantMap: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  disponível: 'default',
  em_transito: 'secondary',
  entregue: 'outline',
  cancelada: 'destructive',
};

export default function AdminLoadsPage() {
  const firestore = useFirestore();
  
  const loadsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'loads'));
  }, [firestore]);
  
  const { data: loads, isLoading } = useCollection(loadsQuery);

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Gerenciamento de Cargas</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm"
      >
        <div className="w-full">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Origem</TableHead>
                    <TableHead>Destino</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Peso</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading && [...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        </TableRow>
                    ))}
                    {!isLoading && loads?.map((load) => (
                        <TableRow key={load.id}>
                            <TableCell className="font-medium">{load.origin}</TableCell>
                            <TableCell>{load.destination}</TableCell>
                            <TableCell>{formatCurrency(load.value)}</TableCell>
                            <TableCell>{load.weight.toLocaleString('pt-BR')} kg</TableCell>
                            <TableCell>
                                <Badge variant={statusVariantMap[load.status] || 'outline'}>{load.status.replace('_', ' ')}</Badge>
                            </TableCell>
                            <TableCell>{formatDate(load.createdAt)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             {!isLoading && loads?.length === 0 && (
                <div className="text-center p-8 text-muted-foreground">
                    Nenhuma carga encontrada.
                </div>
            )}
        </div>
      </div>
    </>
  );
}
