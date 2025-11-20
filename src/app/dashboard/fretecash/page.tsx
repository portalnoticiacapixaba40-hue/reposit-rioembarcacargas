
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Coins, Gift, Info, MessageCircle, PiggyBank } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";


const formatCurrency = (value: number) => {
    if (typeof value !== 'number') return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

export default function FretecashPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const freteCashBalance = userData?.freteCashBalance || 0;
  const realBalance = freteCashBalance / 100;

  const handleRedeem = () => {
    if (!user) return;
    const message = `Olá! Quero resgatar meu saldo Fretecash.\n\nID do Perfil: ${user.uid}\nSaldo Fretecash: ${freteCashBalance} FC\nValor em Reais: ${formatCurrency(realBalance)}\n\nAguardando instruções para o envio da nota fiscal.`;
    const whatsappUrl = `https://wa.me/5527998574010?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  
  const isLoading = isUserLoading || isUserDataLoading;

  if (isLoading) {
    return <FretecashSkeleton />
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Minha Carteira Fretecash</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <PiggyBank className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <CardTitle>Programa de Fidelidade</CardTitle>
                        <CardDescription>Seus fretes viram benefícios exclusivos.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-center p-6 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Seu saldo atual</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                        <Coins className="w-8 h-8 text-primary" />
                        <p className="text-4xl font-bold">{freteCashBalance.toLocaleString('pt-BR')}</p>
                    </div>
                     <p className="text-lg font-semibold text-muted-foreground mt-1">= {formatCurrency(realBalance)}</p>
                </div>
                
                <div className="space-y-4">
                    <h3 className="font-semibold text-foreground flex items-center gap-2"><Gift className="w-5 h-5"/>Como usar seu saldo?</h3>
                    <p className="text-sm text-muted-foreground">
                        Seu saldo Fretecash pode ser usado para o reembolso de despesas essenciais na estrada. Cada <strong className="text-foreground">100 Fretecash</strong> equivalem a <strong className="text-foreground">R$ 1,00</strong>.
                    </p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2 pl-2">
                        <li>Banho em postos de combustível parceiros.</li>
                        <li>Lanches e refeições (almoço/jantar).</li>
                        <li>Itens de higiene pessoal (sabonete, pasta de dente, etc.).</li>
                    </ul>
                </div>
                 <Separator />
                 <Alert variant="default" className="bg-card">
                    <Info className="h-4 w-4" />
                    <AlertTitle>Importante: Regras para Resgate</AlertTitle>
                    <AlertDescription>
                        Para que o valor seja liberado, é <strong className="text-foreground">obrigatório apresentar a nota/cupom fiscal</strong> da sua compra ou serviço via WhatsApp após iniciar o resgate. O valor será transferido para sua conta via PIX.
                    </AlertDescription>
                </Alert>
            </CardContent>
             <CardFooter>
                 <Button className="w-full" onClick={handleRedeem} disabled={freteCashBalance <= 0}>
                    <MessageCircle className="mr-2" />
                    Resgatar Saldo
                </Button>
            </CardFooter>
        </Card>
        
        {/* Placeholder for future components */}
        <Card className="hidden lg:flex lg:flex-col">
            <CardHeader>
                <CardTitle>Extrato</CardTitle>
                <CardDescription>Seu histórico de pontos.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 items-center justify-center">
                 <p className="text-sm text-muted-foreground">Em breve...</p>
            </CardContent>
        </Card>
      </div>
    </>
  );
}


function FretecashSkeleton() {
    return (
         <>
            <div className="flex items-center">
                <Skeleton className="h-8 w-64" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Skeleton className="w-16 h-16 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-48" />
                                <Skeleton className="h-4 w-64" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="text-center p-6 bg-muted/50 rounded-lg">
                           <Skeleton className="h-4 w-24 mx-auto" />
                           <Skeleton className="h-10 w-32 mx-auto mt-2" />
                           <Skeleton className="h-6 w-24 mx-auto mt-1" />
                        </div>
                         <div className="space-y-4">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-4 w-full" />
                             <div className="space-y-2 pl-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                        </div>
                        <Separator />
                        <Skeleton className="h-24 w-full" />
                    </CardContent>
                    <CardFooter>
                        <Skeleton className="h-10 w-full" />
                    </CardFooter>
                </Card>
                <Card className="hidden lg:flex lg:flex-col">
                     <CardHeader>
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-4 w-40" />
                    </CardHeader>
                    <CardContent className="flex flex-1 items-center justify-center">
                        <p className="text-sm text-muted-foreground">Em breve...</p>
                    </CardContent>
                </Card>
            </div>
        </>
    )
}
