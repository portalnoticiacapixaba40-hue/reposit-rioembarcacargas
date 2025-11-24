
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Truck, User, MapPin, AlertTriangle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useEffect, useState } from 'react';

const INACTIVITY_THRESHOLD_MINUTES = 10;

// This is a placeholder for a real map component.
// In a real application, you would integrate Google Maps, Leaflet, etc.
const MapPlaceholder = ({ lat, lon }: { lat?: number; lon?: number }) => {
  const googleMapsUrl = lat && lon ? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}` : null;
  
  const content = (
      <div className="text-center text-muted-foreground">
        <MapPin className="mx-auto h-12 w-12" />
        {lat && lon ? (
          <>
            <p className="mt-4 font-semibold">Localização Atual</p>
            <p className="text-sm font-mono">
              Lat: {lat.toFixed(4)}, Lon: {lon.toFixed(4)}
            </p>
            <div className="flex items-center justify-center gap-2 mt-2 text-sm text-primary hover:underline">
                Ver no Google Maps <ExternalLink className="h-4 w-4"/>
            </div>
          </>
        ) : (
          <p className="mt-4">Nenhuma coordenada recebida</p>
        )}
      </div>
  );

  if (googleMapsUrl) {
    return (
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="block w-full h-96 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 transition-colors">
            {content}
        </a>
    )
  }

  return (
    <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
      {content}
    </div>
  );
};

export default function AdminLoadTrackPage() {
  const params = useParams();
  const router = useRouter();
  const firestore = useFirestore();
  const [isInactive, setIsInactive] = useState(false);

  const id = typeof params.id === 'string' ? params.id : null;

  const loadDocRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'loads', id);
  }, [firestore, id]);

  const { data: load, isLoading: isLoadLoading } = useDoc(loadDocRef);

  const driverDocRef = useMemoFirebase(() => {
    if (!firestore || !load?.driverId) return null;
    return doc(firestore, 'users', load.driverId);
  }, [firestore, load?.driverId]);

  const { data: driver } = useDoc(driverDocRef);

  useEffect(() => {
    if (load?.latestUpdate?.timestamp) {
      const lastUpdate = (load.latestUpdate.timestamp as Timestamp).toDate();
      const now = new Date();
      const diffMinutes = (now.getTime() - lastUpdate.getTime()) / (1000 * 60);
      setIsInactive(diffMinutes > INACTIVITY_THRESHOLD_MINUTES);
    } else {
        setIsInactive(false);
    }

    // Set up an interval to check periodically
    const intervalId = setInterval(() => {
         if (load?.latestUpdate?.timestamp) {
            const lastUpdate = (load.latestUpdate.timestamp as Timestamp).toDate();
            const now = new Date();
            const diffMinutes = (now.getTime() - lastUpdate.getTime()) / (1000 * 60);
            setIsInactive(diffMinutes > INACTIVITY_THRESHOLD_MINUTES);
        }
    }, 60 * 1000); // Check every minute

    return () => clearInterval(intervalId);

  }, [load?.latestUpdate?.timestamp]);


  const isLoading = isLoadLoading;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-96 w-full" />
        <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!load) {
    return (
      <div className="flex flex-1 justify-center items-center">
        <Card className="w-full max-w-md text-center p-8">
          <CardTitle>Carga não encontrada</CardTitle>
          <Button variant="outline" className="mt-6" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
        <h1 className="text-lg font-semibold">Rastreamento da Carga</h1>
      </div>

      <div className="space-y-6">
        <MapPlaceholder
          lat={load.latestUpdate?.latitude}
          lon={load.latestUpdate?.longitude}
        />
        
        {isInactive && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Alerta de Inatividade!</AlertTitle>
                <AlertDescription>
                    O motorista não envia uma atualização de localização há mais de {INACTIVITY_THRESHOLD_MINUTES} minutos.
                </AlertDescription>
            </Alert>
        )}

        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><Truck />Detalhes da Carga</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p><strong>De:</strong> {load.origin}</p>
                    <p><strong>Para:</strong> {load.destination}</p>
                    <p><strong>Status:</strong> <span className="capitalize">{load.status.replace('_', ' ')}</span></p>
                </CardContent>
            </Card>
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><User />Motorista</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                    <p><strong>Nome:</strong> {driver?.name || 'Carregando...'}</p>
                    <p><strong>Última Atualização:</strong> {load.latestUpdate?.location || 'N/A'}</p>
                    <p><strong>Situação:</strong> {load.latestUpdate?.situation || 'N/A'}</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
