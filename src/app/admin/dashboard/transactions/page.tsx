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
  pending: 'default',
  processed: 'secondary',
  completed: 'outline',
};

export default function AdminTransactionsPage() {
  const firestore = useFirestore();
  
  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'transactions'));
  }, [firestore]);
  
  const { data: transactions, isLoading } = useCollection(transactionsQuery);

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Gerenciamento de Transações</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm"
      >
        <div className="w-full">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Valor</TableHead>
                    <TableHead>Taxa</TableHead>
                    <TableHead>Valor Final</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Método</TableHead>
                    <TableHead>Data</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading && [...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        </TableRow>
                    ))}
                    {!isLoading && transactions?.map((tx) => (
                        <TableRow key={tx.id}>
                            <TableCell className="font-medium">{formatCurrency(tx.value)}</TableCell>
                            <TableCell>{formatCurrency(tx.fee)}</TableCell>
                            <TableCell>{formatCurrency(tx.finalValue)}</TableCell>
                            <TableCell>
                                <Badge variant={statusVariantMap[tx.status] || 'outline'}>{tx.status}</Badge>
                            </TableCell>
                            <TableCell>{tx.paymentMethod}</TableCell>
                            <TableCell>{formatDate(tx.createdAt)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             {!isLoading && transactions?.length === 0 && (
                <div className="text-center p-8 text-muted-foreground">
                    Nenhuma transação encontrada.
                </div>
            )}
        </div>
      </div>
    </>
  );
}
