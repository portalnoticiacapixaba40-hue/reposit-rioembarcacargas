'use client';

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Truck } from 'lucide-react';
import LoadCard from '@/components/LoadCard';
import { useCollection, useFirestore, useMemoFirebase, useUser, useDoc } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const firestore = useFirestore();
  const { user } = useUser();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData } = useDoc(userDocRef);
  const userRole = userData?.role;

  const loadsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'loads'), where('status', '==', 'disponível'));
  }, [firestore]);

  const { data: availableLoads, isLoading } = useCollection(loadsQuery);

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Cargas Disponíveis</h1>
        <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                type="search"
                placeholder="Buscar por cidade..."
                className="pl-8 sm:w-[200px] lg:w-[300px]"
                />
            </div>
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Tipo de Carga" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="seca">Carga Seca</SelectItem>
              <SelectItem value="graos">Grãos</SelectItem>
              <SelectItem value="frigorifica">Carga Frigorífica</SelectItem>
              <SelectItem value="paletizados">Paletizados</SelectItem>
            </SelectContent>
          </Select>
          <Button>Filtrar</Button>
        </div>
      </div>
      
      {isLoading && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
        </div>
      )}

      {!isLoading && availableLoads && availableLoads.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {availableLoads.map((load) => (
            <LoadCard key={load.id} load={load} userRole={userRole} />
          ))}
        </div>
      )}
      
      {!isLoading && (!availableLoads || availableLoads.length === 0) && (
         <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
            <div className="flex flex-col items-center gap-1 text-center">
                <Truck className="h-12 w-12 text-muted-foreground" />
                <h3 className="text-2xl font-bold tracking-tight mt-4">Nenhuma carga encontrada</h3>
                <p className="text-sm text-muted-foreground">Tente ajustar seus filtros ou volte mais tarde.</p>
            </div>
         </div>
      )}
    </>
  );
}
