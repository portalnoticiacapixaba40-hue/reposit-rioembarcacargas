
'use client';

import { useState, useMemo, useEffect } from "react";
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

// Component for each driver row to manage its own state
function DriverRow({ driver, onSave, isSaving }: { driver: any, onSave: (userId: string, newBalance: number) => void, isSaving: boolean }) {
  const [newBalance, setNewBalance] = useState<number | null>(null);

  const currentBalance = useMemo(() => driver.freteCashBalance || 0, [driver.freteCashBalance]);
  
  useEffect(() => {
    // Reset local state if the driver data changes from upstream
    setNewBalance(currentBalance);
  }, [currentBalance]);

  const handleBalanceChange = (value: string) => {
    const parsedValue = parseInt(value.replace(/\./g, ''), 10);
    if (!isNaN(parsedValue)) {
      setNewBalance(parsedValue);
    } else {
      setNewBalance(0);
    }
  };
  
  const handleSave = () => {
    if (newBalance !== null) {
      onSave(driver.id, newBalance);
    }
  };
  
  const displayValue = useMemo(() => {
    if (newBalance === null) return '';
    return newBalance.toLocaleString('pt-BR');
  }, [newBalance]);

  return (
    <TableRow>
      <TableCell className="font-medium">{driver.name}</TableCell>
      <TableCell>{driver.email}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2 font-mono text-base">
          <Coins className="w-4 h-4 text-primary" />
          {currentBalance.toLocaleString('pt-BR')}
        </div>
      </TableCell>
      <TableCell>
        <Input 
          type="text"
          placeholder="Digite o novo saldo" 
          value={displayValue}
          onChange={(e) => handleBalanceChange(e.target.value)}
        />
      </TableCell>
      <TableCell>
        <Button size="sm" onClick={handleSave} disabled={newBalance === currentBalance || isSaving}>
          {isSaving ? 'Salvando...' : 'Salvar'}
        </Button>
      </TableCell>
    </TableRow>
  );
}


export default function AdminFretecashPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [savingId, setSavingId] = useState<string | null>(null);
  
  const driversQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), where('role', '==', 'driver'));
  }, [firestore]);
  
  const { data: drivers, isLoading } = useCollection(driversQuery);

  const handleSaveBalance = (userId: string, newBalance: number) => {
    if (!firestore) return;
    setSavingId(userId);

    const userDocRef = doc(firestore, 'users', userId);
    updateDocumentNonBlocking(userDocRef, { freteCashBalance: newBalance });
    
    toast({
      title: "Saldo atualizado!",
      description: `O saldo Fretecash do usuário foi salvo com sucesso.`,
    });
    // The UI will update automatically via the real-time listener.
    // We can remove the saving indicator after a short delay for visual feedback.
    setTimeout(() => setSavingId(null), 1000);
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
                        <DriverRow key={driver.id} driver={driver} onSave={handleSaveBalance} isSaving={savingId === driver.id} />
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
