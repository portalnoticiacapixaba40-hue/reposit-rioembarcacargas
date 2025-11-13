import { mockLoads, mockUsers } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowRight, Truck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

export default function PaymentPage({ params }: { params: { id: string } }) {
  const load = mockLoads.find((l) => l.id === params.id);

  if (!load) {
    notFound();
  }

  const company = mockUsers.find(u => u.id === load.companyId);
  const fee = load.value * 0.018;
  const finalValue = load.value - fee;

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Detalhes e Pagamento</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resumo do Frete</CardTitle>
            <CardDescription>Publicado por {company?.name || 'Empresa desconhecida'}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>{load.origin}</span>
              <ArrowRight className="h-5 w-5 text-muted-foreground mx-4" />
              <span>{load.destination}</span>
            </div>
            <Separator />
            <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Tipo de Carga</p>
                    <p className="font-medium">{load.type}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Peso</p>
                    <p className="font-medium">{load.weight.toLocaleString('pt-BR')} kg</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-medium capitalize">{load.status.replace('_', ' ')}</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Data da Postagem</p>
                    <p className="font-medium">{load.createdAt.toLocaleDateString('pt-BR')}</p>
                </div>
            </div>
            <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Atenção</AlertTitle>
                <AlertDescription>
                    Ao aceitar este frete, você concorda com os termos de serviço da EMBARCA CARGAS e da transportadora.
                </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Pagamento</CardTitle>
                <CardDescription>Resumo financeiro do frete.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                 <Button className="w-full" disabled={load.status !== 'disponível'}>
                    <Truck className="mr-2 h-4 w-4" />
                    Aceitar Frete
                </Button>
                <p className="text-xs text-muted-foreground text-center">O pagamento será processado via Mercado Livre após a confirmação da entrega.</p>
            </CardFooter>
        </Card>
      </div>
    </>
  );
}
