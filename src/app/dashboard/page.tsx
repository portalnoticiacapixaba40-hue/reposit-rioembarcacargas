import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { mockLoads } from '@/lib/data';
import LoadCard from '@/components/LoadCard';

export default function DashboardPage() {
  const availableLoads = mockLoads.filter(
    (load) => load.status === 'disponível'
  );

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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {availableLoads.map((load) => (
          <LoadCard key={load.id} load={load} />
        ))}
      </div>
      {availableLoads.length === 0 && (
         <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
            <div className="flex flex-col items-center gap-1 text-center">
                <h3 className="text-2xl font-bold tracking-tight">Nenhuma carga encontrada</h3>
                <p className="text-sm text-muted-foreground">Tente ajustar seus filtros ou volte mais tarde.</p>
            </div>
         </div>
      )}
    </>
  );
}
