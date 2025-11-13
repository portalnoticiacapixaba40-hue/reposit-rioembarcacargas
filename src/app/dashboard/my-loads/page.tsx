import { mockLoads } from "@/lib/data";
import LoadCard from "@/components/LoadCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MyLoadsPage() {
  const myLoads = mockLoads.filter((load) => load.companyId === 'user-1' || load.companyId === 'user-3'); // Simulating loads for current user
  
  const available = myLoads.filter(l => l.status === 'disponível');
  const inTransit = myLoads.filter(l => l.status === 'em_transito');
  const delivered = myLoads.filter(l => l.status === 'entregue');
  const canceled = myLoads.filter(l => l.status === 'cancelada');

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Minhas Cargas</h1>
      </div>
      <Tabs defaultValue="available">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="available">Disponíveis ({available.length})</TabsTrigger>
          <TabsTrigger value="inTransit">Em Trânsito ({inTransit.length})</TabsTrigger>
          <TabsTrigger value="delivered">Entregues ({delivered.length})</TabsTrigger>
          <TabsTrigger value="canceled">Canceladas ({canceled.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="available" className="mt-4">
            {available.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {available.map(load => <LoadCard key={load.id} load={load} />)}
                </div>
            ) : <EmptyState />}
        </TabsContent>
        <TabsContent value="inTransit" className="mt-4">
            {inTransit.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {inTransit.map(load => <LoadCard key={load.id} load={load} />)}
                </div>
            ) : <EmptyState />}
        </TabsContent>
        <TabsContent value="delivered" className="mt-4">
             {delivered.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {delivered.map(load => <LoadCard key={load.id} load={load} />)}
                </div>
            ) : <EmptyState />}
        </TabsContent>
        <TabsContent value="canceled" className="mt-4">
             {canceled.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {canceled.map(load => <LoadCard key={load.id} load={load} />)}
                </div>
            ) : <EmptyState />}
        </TabsContent>
      </Tabs>
    </>
  );
}

function EmptyState() {
    return (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
            <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl font-bold tracking-tight">Nenhuma carga nesta categoria</h3>
                <p className="text-sm text-muted-foreground">Não há cargas com este status no momento.</p>
            </div>
         </div>
    )
}
