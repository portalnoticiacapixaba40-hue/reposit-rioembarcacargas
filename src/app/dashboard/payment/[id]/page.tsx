
'use client';

import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowRight, List, Weight, CheckCircle, CalendarDays, MessageSquare, Coins } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useDoc, useFirestore, useMemoFirebase, useUser, addDocumentNonBlocking } from "@/firebase";
import { doc, Timestamp, collection, where, query, getDocs, serverTimestamp, writeBatch } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { FirestorePermissionError } from "@/firebase/errors";
import { errorEmitter } from "@/firebase/error-emitter";

const formatCurrency = (value: number) => {
    if (typeof value !== 'number') return '';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
}

const formatDate = (timestamp: any) => {
    if (timestamp instanceof Timestamp) {
        return timestamp.toDate().toLocaleDateString('pt-BR');
    }
    return '...';
}

const generateDisplayId = (id: string | null) => {
  if (!id) return '';
  return `#5320${id.substring(0, 4).toUpperCase()}`;
}

const ADMIN_UID = 'iO15twpfWJhm6XjhEm783qMg6fJ2'; // Hardcoded Admin UID

export default function PaymentPage() {
  const router = useRouter();
  const params = useParams();
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  
  const id = typeof params.id === 'string' ? params.id : null;

  const loadRef = useMemoFirebase(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'loads', id);
  }, [firestore, id]);

  const { data: load, isLoading } = useDoc(loadRef);

  const displayId = generateDisplayId(id);

  const handleAcceptLoad = async () => {
    if (!load || !id || !user || !firestore) return;
    const fee = load.value * 0.018;
    const fretecashEarned = Math.floor(load.value / 1000) * 1250;

    const interestMessage = `
Olá! Tenho interesse na carga.

*ID da Carga:* ${id}
*ID do Motorista:* ${user.uid}

*Origem:* ${load.origin}
*Destino:* ${load.destination}

*Valor do Frete:* ${formatCurrency(load.value)}
*Taxa da Plataforma (1.8%):* -${formatCurrency(fee)}
*Potencial de Fretecash:* ${fretecashEarned.toLocaleString('pt-BR')} FC

Estou ciente das condições e aguardo os próximos passos.
    `.trim();

    try {
        const chatsRef = collection(firestore, 'chats');
        const q1 = query(chatsRef, where('user1Id', '==', user.uid), where('user2Id', '==', ADMIN_UID));
        const q2 = query(chatsRef, where('user1Id', '==', ADMIN_UID), where('user2Id', '==', user.uid));

        const [querySnapshot1, querySnapshot2] = await Promise.all([getDocs(q1), getDocs(q2)]);
        
        let existingChatId: string | null = null;
        if (!querySnapshot1.empty) {
            existingChatId = querySnapshot1.docs[0].id;
        } else if (!querySnapshot2.empty) {
            existingChatId = querySnapshot2.docs[0].id;
        }

        let chatId = existingChatId;
        const batch = writeBatch(firestore);
        
        let newChatData: any = null;

        if (!chatId) {
            const newChatDocRef = doc(collection(firestore, 'chats'));
            chatId = newChatDocRef.id;
            newChatData = {
                id: chatId,
                user1Id: user.uid,
                user2Id: ADMIN_UID,
                createdAt: serverTimestamp(),
                lastMessage: interestMessage.substring(0, 100)
            };
            batch.set(newChatDocRef, newChatData);
        }
        
        if (!chatId) {
             throw new Error("Falha ao obter o ID do chat.");
        }

        const newMessageDocRef = doc(collection(firestore, 'chats', chatId, 'messages'));
        const newMessageData = {
            id: newMessageDocRef.id,
            chatId: chatId,
            senderId: user.uid,
            content: interestMessage,
            createdAt: serverTimestamp(),
        };
        batch.set(newMessageDocRef, newMessageData);

        await batch.commit().catch(error => {
            const permissionError = new FirestorePermissionError({
                path: newChatData ? `chats/${chatId}` : `chats/${chatId}/messages`,
                operation: 'create',
                requestResourceData: newChatData || newMessageData,
            });
            errorEmitter.emit('permission-error', permissionError);
            throw permissionError; // Re-throw the detailed error
        });
        
        toast({
            title: "Interesse enviado!",
            description: "Sua mensagem foi enviada para nossa equipe. Acompanhe a resposta no chat.",
        });
        router.push(`/dashboard/chat/${chatId}`);

    } catch (error) {
        if (!(error instanceof FirestorePermissionError)) {
             console.error("Erro ao criar chat ou enviar mensagem:", error);
             toast({
                variant: "destructive",
                title: "Erro ao enviar mensagem",
                description: "Não foi possível iniciar o chat devido a um problema inesperado.",
             });
        }
        // If it is a FirestorePermissionError, it will be thrown and caught by the global error boundary.
    }
  };

  if (isLoading || !id) {
    return <PaymentPageSkeleton />;
  }

  if (!load) {
      return (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
            <div className="flex flex-col items-center gap-1 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground" />
                <h3 className="text-2xl font-bold tracking-tight mt-4">Carga não encontrada</h3>
                <p className="text-sm text-muted-foreground">O ID da carga que você está procurando não foi encontrado.</p>
                 <Button variant="outline" className="mt-4" onClick={() => router.back()}>
                    Voltar
                </Button>
            </div>
         </div>
      )
  }

  const fee = load.value * 0.018;
  const finalValue = load.value - fee;
  const fretecashEarned = Math.floor(load.value / 1000) * 1250;
  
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
                    <CardDescription>Publicado na plataforma</CardDescription>
                </div>
                <span className="font-mono text-sm text-muted-foreground">{id}</span>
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
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><CalendarDays className="size-4" />Data da Postagem</p>
                    <p className="font-medium">{formatDate(load.createdAt)}</p>
                </div>
                {load.materials && load.materials.length > 0 && (
                  <div className="space-y-2 sm:col-span-2">
                      <p className="text-sm text-muted-foreground">Materiais Necessários</p>
                      <div className="flex flex-wrap gap-2">
                          {load.materials.map((material: string) => (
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
                    Ao manifestar interesse, você concorda com os termos de serviço da EMBARCA CARGAS. A negociação e aceite serão feitos pelo chat da plataforma.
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
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Bônus Fretecash</span>
                    <span className="text-primary flex items-center gap-1"><Coins className="size-4"/> {fretecashEarned.toLocaleString('pt-BR')}</span>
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
                <p className="text-xs text-muted-foreground text-center">Uma conversa com nossa equipe será iniciada no chat.</p>
            </CardFooter>
        </Card>
      </div>
    </>
  );
}

function PaymentPageSkeleton() {
  return (
    <>
      <div className="flex items-center">
        <Skeleton className="h-8 w-48" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-4 w-32 mt-2" />
              </div>
              <Skeleton className="h-5 w-20" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <Skeleton className="h-7 w-36" />
              <Skeleton className="h-7 w-36" />
            </div>
            <Separator />
            <div className="grid sm:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-32" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <Skeleton className="h-7 w-28" />
            <Skeleton className="h-4 w-40 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4 flex-grow">
            <div className="flex justify-between">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-20" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-5 w-16" />
            </div>
            <Separator />
            <div className="flex justify-between">
              <Skeleton className="h-7 w-28" />
              <Skeleton className="h-7 w-24" />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </CardFooter>
        </Card>
      </div>
    </>
  );
}

    