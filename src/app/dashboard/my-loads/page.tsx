'use client';

import LoadCard from "@/components/LoadCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Truck } from "lucide-react";

export default function MyLoadsPage() {
  const firestore = useFirestore();
  const { user } = useUser();

  const myLoadsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // This query will fetch loads where the current user is the company that posted it.
    // For drivers, we would need a different logic, e.g., where 'driverId' === user.uid
    return query(collection(firestore, 'loads'), where('companyId', '==', user.uid));
  }, [firestore, user]);

  const { data: myLoads, isLoading } = useCollection(myLoadsQuery);
  
  const available = myLoads?.filter(l => l.status === 'disponível') || [];
  const inTransit = myLoads?.filter(l => l.status === 'em_transito') || [];
  const delivered = myLoads?.filter(l => l.status === 'entregue') || [];
  const canceled = myLoads?.filter(l => l.status === 'cancelada') || [];

  const renderLoadList = (loads: any[]) => {
    if (isLoading) {
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
        </div>
      );
    }
    if (loads.length === 0) {
      return <EmptyState />;
    }
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loads.map(load => <LoadCard key={load.id} load={load} />)}
      </div>
    );
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Minhas Cargas</h1>
      </div>
      <Tabs defaultValue="available">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="available">Disponíveis ({isLoading ? '...' : available.length})</TabsTrigger>
          <TabsTrigger value="inTransit">Em Trânsito ({isLoading ? '...' : inTransit.length})</TabsTrigger>
          <TabsTrigger value="delivered">Entregues ({isLoading ? '...' : delivered.length})</TabsTrigger>
          <TabsTrigger value="canceled">Canceladas ({isLoading ? '...' : canceled.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="available" className="mt-4">
            {renderLoadList(available)}
        </TabsContent>
        <TabsContent value="inTransit" className="mt-4">
            {renderLoadList(inTransit)}
        </TabsContent>
        <TabsContent value="delivered" className="mt-4">
             {renderLoadList(delivered)}
        </TabsContent>
        <TabsContent value="canceled" className="mt-4">
             {renderLoadList(canceled)}
        </TabsContent>
      </Tabs>
    </>
  );
}

function EmptyState() {
    return (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
            <div className="flex flex-col items-center gap-1 text-center">
                <Truck className="h-12 w-12 text-muted-foreground" />
                <h3 className="text-2xl font-bold tracking-tight mt-4">Nenhuma carga nesta categoria</h3>
                <p className="text-sm text-muted-foreground">Não há cargas com este status no momento.</p>
            </div>
         </div>
    )
}
