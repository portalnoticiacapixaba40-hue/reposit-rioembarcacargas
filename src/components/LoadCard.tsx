import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Package, DollarSign, ListChecks, MapPin, Info, Map } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Timestamp } from 'firebase/firestore';

export interface LoadUpdate {
  id?: string;
  latitude?: number;
  longitude?: number;
  location: string;
  situation: string;
  timestamp: Timestamp | Date;
}

export interface LoadData {
  id: string;
  origin: string;
  destination: string;
  value: number;
  type: string;
  weight: number;
  status: 'disponível' | 'em_transito' | 'entregue' | 'cancelada';
  materials?: string[];
  createdAt: Timestamp | Date;
  companyId: string;
  driverId?: string;
  latestUpdate?: LoadUpdate;
}

interface LoadCardProps {
  load: LoadData;
  userRole?: 'driver' | 'company' | 'admin';
  onUpdateStatusClick?: (load: LoadData) => void;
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

const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Aguardando atualização';
    const date = timestamp instanceof Timestamp ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}


export default function LoadCard({ load, userRole, onUpdateStatusClick }: LoadCardProps) {
  const isDriver = userRole === 'driver';
  const isCompany = userRole === 'company';
  const isAdmin = userRole === 'admin';
  const isAvailable = load.status === 'disponível';
  const isInTransit = load.status === 'em_transito';


  const handleUpdateClick = () => {
    if (onUpdateStatusClick) {
      onUpdateStatusClick(load);
    }
  }

  const renderPrimaryAction = () => {
    // For anyone, if the load is available, show details link.
    if (isAvailable) {
      return (
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/dashboard/payment/${load.id}`}>Ver Detalhes</Link>
        </Button>
      );
    }
    
    // For Company, show tracking link for their non-available loads.
    if (isCompany && !isAvailable) {
      return (
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/dashboard/loads/${load.id}`}>Acompanhar Carga</Link>
        </Button>
      );
    }
    
    // For Admin, link to admin tracking page for any load.
    if (isAdmin) {
       return (
        <Button asChild className="w-full" variant="secondary">
          <Link href={`/admin/dashboard/loads/${load.id}/track`}><Map className="mr-2"/>Rastrear Carga</Link>
        </Button>
      );
    }
    
    // For Driver, only show tracking for delivered/canceled. "In transit" has its own button.
    if (isDriver && !isAvailable && !isInTransit) {
        return (
            <Button asChild className="w-full" variant="secondary">
                <Link href={`/dashboard/loads/${load.id}`}>Ver Resumo</Link>
            </Button>
        );
    }

    return null;
  }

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
         {load.latestUpdate && (
          <div className="border-t pt-4 mt-4">
            <p className="text-xs font-semibold text-primary mb-2">ÚLTIMA ATUALIZAÇÃO</p>
             <div className="flex items-start text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4 mt-0.5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">{load.latestUpdate.location}</p>
                  <p>{load.latestUpdate.situation}</p>
                  <p className="text-xs mt-1">{formatDate(load.latestUpdate.timestamp)}</p>
                </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="grid grid-cols-1 gap-2">
        {renderPrimaryAction()}
        {isDriver && isInTransit && (
            <Button className="w-full" onClick={handleUpdateClick}>
                <Info className="mr-2 h-4 w-4" />
                Atualizar Status
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
