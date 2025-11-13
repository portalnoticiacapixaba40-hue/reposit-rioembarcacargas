import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Package, DollarSign, ListChecks } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Timestamp } from 'firebase/firestore';

// Expanding the Load type to include potential Firestore data structure
export interface LoadData {
  id: string;
  origin: string;
  destination: string;
  value: number;
  type: string;
  weight: number;
  status: 'disponível' | 'em_transito' | 'entregue' | 'cancelada';
  materials?: string[];
  createdAt: Timestamp | Date; // Can be a Firestore Timestamp or a Date object
  companyId: string;
}

interface LoadCardProps {
  load: LoadData;
}

const statusVariantMap: Record<LoadData['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
  disponível: 'default',
  em_transito: 'secondary',
  entregue: 'outline',
  cancelada: 'destructive',
};

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

export default function LoadCard({ load }: LoadCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-lg font-bold">
                    {load.origin}
                </CardTitle>
                <span className="text-sm text-muted-foreground">para</span>
                <CardTitle className="text-lg font-bold">
                    {load.destination}
                </CardTitle>
            </div>
            <Badge variant={statusVariantMap[load.status]} className="capitalize">
                {load.status.replace('_', ' ')}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center text-sm text-muted-foreground">
          <DollarSign className="mr-2 h-4 w-4" />
          <span className="font-semibold text-lg text-foreground">{formatCurrency(load.value)}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <Package className="mr-2 h-4 w-4" />
          <span>{load.type}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <Truck className="mr-2 h-4 w-4" />
          <span>{load.weight.toLocaleString('pt-BR')} kg</span>
        </div>
        {load.materials && load.materials.length > 0 && (
            <div className="flex items-center text-sm text-muted-foreground">
                <ListChecks className="mr-2 h-4 w-4" />
                <span>Precisa de {load.materials.join(', ')}</span>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/dashboard/payment/${load.id}`}>Ver Detalhes</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
