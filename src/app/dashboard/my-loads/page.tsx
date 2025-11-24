
'use client';

import { useState } from 'react';
import LoadCard from "@/components/LoadCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollection, useFirestore, useUser, useDoc, useMemoFirebase, addDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase";
import { collection, query, where, doc, serverTimestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Truck } from "lucide-react";
import type { LoadData } from "@/components/LoadCard";
import { UpdateStatusModal } from '@/components/UpdateStatusModal';

export default function MyLoadsPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);
  const userRole = userData?.role;

  const [selectedLoad, setSelectedLoad] = useState<LoadData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Determine which field to query on based on user role
  const queryField = userRole === 'driver' ? 'driverId' : 'companyId';
  
  const myLoadsQuery = useMemoFirebase(() => {
    if (!firestore || !user || !userRole) return null;
    return query(collection(firestore, 'loads'), where(queryField, '==', user.uid));
  }, [firestore, user, userRole]);

  const { data: myLoads, isLoading: areLoadsLoading } = useCollection(myLoadsQuery);
  
  const handleUpdateStatusClick = (load: LoadData) => {
    setSelectedLoad(load);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedLoad(null);
  };

  const handleModalSubmit = (updateData: { location: string, situation: string, latitude?: number, longitude?: number }) => {
    if (!firestore || !user || !selectedLoad) return;
    
    // 1. Create the new update document in the subcollection
    const updateCollectionRef = collection(firestore, 'loads', selectedLoad.id, 'updates');
    const newUpdate = {
      ...updateData,
      driverId: user.uid,
      loadId: selectedLoad.id,
      timestamp: serverTimestamp(), // Use server timestamp for consistency
    };
    addDocumentNonBlocking(updateCollectionRef, newUpdate);

    // 2. Denormalize and update the `latestUpdate` field on the parent load document
    const loadDocRef = doc(firestore, 'loads', selectedLoad.id);
    updateDocumentNonBlocking(loadDocRef, { latestUpdate: newUpdate, status: 'em_transito' });

    handleModalClose();
  };

  const isLoading = isUserLoading || isUserDataLoading || areLoadsLoading;

  const inTransit = myLoads?.filter(l => l.status === 'em_transito') || [];
  const delivered = myLoads?.filter(l => l.status === 'entregue') || [];

  const renderLoadList = (loads: any[]) => {
    if (isLoading) {
      return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-96 w-full" />)}
        </div>
      );
    }
    if (loads.length === 0) {
      return <EmptyState />;
    }
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loads.map(load => (
          <LoadCard 
            key={load.id} 
            load={load} 
            userRole={userRole} 
            onUpdateStatusClick={userRole === 'driver' ? handleUpdateStatusClick : undefined}
          />
        ))}
      </div>
    );
  };
  
  if (userRole === 'company') {
      const available = myLoads?.filter(l => l.status === 'disponível') || [];
      const canceled = myLoads?.filter(l => l.status === 'cancelada') || [];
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
      )
  }


  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Meus Fretes</h1>
      </div>
      <Tabs defaultValue="inTransit">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="inTransit">Em Trânsito ({isLoading ? '...' : inTransit.length})</TabsTrigger>
          <TabsTrigger value="delivered">Entregues ({isLoading ? '...' : delivered.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="inTransit" className="mt-4">
            {renderLoadList(inTransit)}
        </TabsContent>
        <TabsContent value="delivered" className="mt-4">
             {renderLoadList(delivered)}
        </TabsContent>
      </Tabs>

      {selectedLoad && (
        <UpdateStatusModal 
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSubmit={handleModalSubmit}
          load={selectedLoad}
        />
      )}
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
