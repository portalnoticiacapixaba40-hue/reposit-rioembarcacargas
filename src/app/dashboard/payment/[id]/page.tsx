'use client';

import { mockLoads, mockUsers } from "@/lib/data";
import { notFound, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowRight, Truck, MessageSquare, List, Weight, CheckCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

export default function PaymentPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const load = mockLoads.find((l) => l.id === params.id);

  if (!load) {
    notFound();
  }

  const company = mockUsers.find(u => u.id === load.companyId);
  const fee = load.value * 0.018;
  const finalValue = load.value - fee;
  const displayId = `#${load.id.replace('load-', '53200')}`;
  
  const handleAcceptLoad = () => {
    const message = `Olá! Tenho interesse na carga ID ${displayId} (${load.origin} para ${load.destination}). Valor do frete: ${formatCurrency(load.value)}. Estou ciente que a taxa da plataforma é de 1.8% (${formatCurrency(fee)}).`;
    const whatsappUrl = `https://wa.me/5527998574010?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Detalhes do Frete</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
             <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Resumo do Frete</CardTitle>
                    <CardDescription>Publicado por {company?.name || 'Empresa desconhecida'}</CardDescription>
                </div>
                <span className="font-mono text-sm text-muted-foreground">{displayId}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>{load.origin}</span>
              <ArrowRight className="h-5 w-5 text-muted-foreground mx-4" />
              <span>{load.destination}</span>
            </div>
            <Separator />
            <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><List className="size-4"/>Tipo de Carga</p>
                    <p className="font-medium">{load.type}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Weight className="size-4"/>Peso</p>
                    <p className="font-medium">{load.weight.toLocaleString('pt-BR')} kg</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><CheckCircle className="size-4"/>Status</p>
                    <p className="font-medium capitalize">{load.status.replace('_', ' ')}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Data da Postagem</p>
                    <p className="font-medium">{load.createdAt.toLocaleDateString('pt-BR')}</p>
                </div>
                {load.materials && load.materials.length > 0 && (
                  <div className="space-y-2 sm:col-span-2">
                      <p className="text-sm text-muted-foreground">Materiais Necessários</p>
                      <div className="flex flex-wrap gap-2">
                          {load.materials.map(material => (
                              <Badge key={material} variant="secondary">{material}</Badge>
                          ))}
                      </div>
                  </div>
                )}
            </div>
            <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Atenção</AlertTitle>
                <AlertDescription>
                    Ao manifestar interesse, você concorda com os termos de serviço da EMBARCA CARGAS. A negociação final e o aceite são feitos via WhatsApp.
                </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Pagamento</CardTitle>
                <CardDescription>Resumo financeiro do frete.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Valor do Frete</span>
                    <span>{formatCurrency(load.value)}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxa EMBARCA CARGAS (1.8%)</span>
                    <span className="text-destructive">-{formatCurrency(fee)}</span>
                </div>
                <Separator />
                 <div className="flex justify-between font-bold text-lg">
                    <span>Valor a Receber</span>
                    <span>{formatCurrency(finalValue)}</span>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
                 <Button className="w-full" disabled={load.status !== 'disponível'} onClick={handleAcceptLoad}>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Tenho Interesse
                </Button>
                <p className="text-xs text-muted-foreground text-center">Você será redirecionado para o WhatsApp para negociar com a agência.</p>
            </CardFooter>
        </Card>
      </div>
    </>
  );
}
