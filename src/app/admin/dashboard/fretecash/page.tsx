
'use client';

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCollection, useFirestore, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase";
import { collection, query, where, doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Coins } from "lucide-react";

export default function AdminFretecashPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const driversQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), where('role', '==', 'driver'));
  }, [firestore]);
  
  const { data: drivers, isLoading } = useCollection(driversQuery);
  
  const [balances, setBalances] = useState<Record<string, number>>({});

  // Memoize to prevent re-rendering issues
  const driverBalances = useMemo(() => {
    const initialBalances: Record<string, number> = {};
    if (drivers) {
      drivers.forEach(driver => {
        initialBalances[driver.id] = driver.freteCashBalance || 0;
      });
    }
    return initialBalances;
  }, [drivers]);

  // Handle local state for input changes
  const handleBalanceChange = (userId: string, value: string) => {
    const newBalance = parseInt(value, 10) || 0;
    setBalances(prev => ({ ...prev, [userId]: newBalance }));
  };

  const handleSaveBalance = (userId: string) => {
    if (!firestore) return;
    const newBalance = balances[userId];

    // If no new balance is set in local state, use the one from the database
    const balanceToSave = newBalance === undefined ? (driverBalances[userId] || 0) : newBalance;

    const userDocRef = doc(firestore, 'users', userId);
    updateDocumentNonBlocking(userDocRef, { freteCashBalance: balanceToSave });
    
    toast({
      title: "Saldo atualizado!",
      description: `O saldo Fretecash do usuário foi salvo com sucesso.`,
    });
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Gerenciamento Fretecash</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30"
      >
        <div className="w-full">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Motorista</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Saldo Atual (FC)</TableHead>
                    <TableHead className="w-[250px]">Novo Saldo</TableHead>
                    <TableHead>
                        <span className="sr-only">Ações</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading && [...Array(3)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-10 w-full" /></TableCell>
                            <TableCell><Skeleton className="h-10 w-20" /></TableCell>
                        </TableRow>
                    ))}
                    {!isLoading && drivers?.map((driver) => (
                        <TableRow key={driver.id}>
                            <TableCell className="font-medium">{driver.name}</TableCell>
                            <TableCell>{driver.email}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2 font-mono text-base">
                                    <Coins className="w-4 h-4 text-primary" />
                                    {(driver.freteCashBalance || 0).toLocaleString('pt-BR')}
                                </div>
                            </TableCell>
                            <TableCell>
                                <Input 
                                    type="number" 
                                    placeholder="Digite o novo saldo" 
                                    defaultValue={driver.freteCashBalance || 0}
                                    onChange={(e) => handleBalanceChange(driver.id, e.target.value)}
                                />
                            </TableCell>
                            <TableCell>
                               <Button size="sm" onClick={() => handleSaveBalance(driver.id)}>Salvar</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {!isLoading && drivers?.length === 0 && (
                <div className="text-center p-8 text-muted-foreground">
                    Nenhum motorista encontrado.
                </div>
            )}
        </div>
      </div>
    </>
  );
}
