
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { useFirestore, updateDocumentNonBlocking } from "@/firebase";
import { collection, getDocs, doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Wand2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function AdminSettingsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleFixPhoneNumbers = async () => {
    if (!firestore) return;

    setIsUpdating(true);

    try {
      const usersRef = collection(firestore, "users");
      const querySnapshot = await getDocs(usersRef);
      let updatedCount = 0;

      const updatePromises: Promise<void>[] = [];

      querySnapshot.forEach(userDoc => {
        const userData = userDoc.data();
        if (userData.phone && !userData.phone.startsWith('+')) {
          const sanitizedPhone = userData.phone.replace(/\D/g, '');
          const finalPhone = sanitizedPhone.startsWith('55') ? `+${sanitizedPhone}` : `+55${sanitizedPhone}`;
          
          const userDocRef = doc(firestore, 'users', userDoc.id);
          // Use a non-blocking update
          updateDocumentNonBlocking(userDocRef, { phone: finalPhone });
          updatedCount++;
        }
      });
      
      toast({
        title: "Atualização Iniciada!",
        description: `${updatedCount} números de telefone estão sendo corrigidos em segundo plano.`,
      });

    } catch (error) {
      console.error("Erro ao atualizar números de telefone:", error);
      toast({
        variant: "destructive",
        title: "Erro na Correção",
        description: "Ocorreu um erro ao tentar corrigir os números de telefone.",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Configurações Gerais</h1>
      </div>
      <div
        className="flex flex-1 justify-start rounded-lg border border-dashed shadow-sm border-muted-foreground/30 p-4"
      >
        <div className="w-full max-w-2xl">
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>Manutenção de Dados</CardTitle>
              <CardDescription>Ações para corrigir e manter a integridade dos dados da plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-semibold">Corrigir Números de Telefone</h3>
                  <p className="text-sm text-muted-foreground">Adiciona o prefixo +55 a todos os números de telefone que ainda não o possuem.</p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" disabled={isUpdating}>
                      <Wand2 className="mr-2 h-4 w-4" />
                      {isUpdating ? 'Corrigindo...' : 'Executar Correção'}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirmar Correção?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta ação irá percorrer todos os usuários e adicionar o prefixo de país (+55) aos números de telefone que não o possuem. A operação é segura e não afetará números já formatados. Deseja continuar?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction onClick={handleFixPhoneNumbers}>Sim, Corrigir</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
             <CardFooter>
                 <p className="text-xs text-muted-foreground">Use estas ferramentas com cuidado. As ações podem ser irreversíveis.</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
