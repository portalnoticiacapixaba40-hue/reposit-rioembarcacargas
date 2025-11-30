
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFirestore, useUser } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { NumericInput } from "@/components/ui/numeric-input";
import { moderateLoadDescription } from "@/ai/flows/moderate-load-flow";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";


const materials = [
    { id: 'corda', label: 'Corda' },
    { id: 'cantoneira', label: 'Cantoneira' },
    { id: 'cinta', label: 'Cinta com Catraca' },
    { id: 'lona', label: 'Lona' },
];

const postLoadSchema = z.object({
  origin: z.string().min(1, "O campo origem é obrigatório."),
  destination: z.string().min(1, "O campo destino é obrigatório."),
  value: z.number().min(1, "O valor do frete deve ser maior que zero."),
  type: z.string().min(1, "O tipo da carga é obrigatório."),
  weight: z.number().min(1, "O peso deve ser maior que zero."),
  materials: z.array(z.string()).optional(),
  description: z.string().optional(),
});

type PostLoadFormValues = z.infer<typeof postLoadSchema>;

export default function PostLoadPage() {
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();
  const [isModerationAlertOpen, setIsModerationAlertOpen] = useState(false);
  const [moderationReason, setModerationReason] = useState("");

  const form = useForm<PostLoadFormValues>({
    resolver: zodResolver(postLoadSchema),
    defaultValues: {
      origin: "",
      destination: "",
      value: 0,
      type: "",
      weight: 0,
      materials: [],
      description: "",
    }
  });

  const onSubmit = async (data: PostLoadFormValues) => {
    if (!user || !firestore) {
      toast({
        variant: "destructive",
        title: "Erro de autenticação",
        description: "Você precisa estar logado para publicar uma carga.",
      });
      return;
    }

    if (data.description) {
        const moderationResult = await moderateLoadDescription({ description: data.description });
        if (!moderationResult.isAllowed) {
            setModerationReason(moderationResult.reason || "A descrição viola nossa política de compartilhamento de informações de contato.");
            setIsModerationAlertOpen(true);
            return;
        }
    }


    const loadsCollection = collection(firestore, 'loads');
    const newLoad = {
      ...data,
      value: data.value / 100, 
      companyId: user.uid,
      status: 'disponível',
      createdAt: serverTimestamp(),
    };
    
    addDocumentNonBlocking(loadsCollection, newLoad);
    
    toast({
        title: "Carga publicada com sucesso!",
        description: "Sua carga já está visível para milhares de motoristas."
    });

    router.push('/dashboard/my-loads');
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Publicar Nova Carga</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Detalhes da Carga</CardTitle>
          <CardDescription>
            Preencha as informações abaixo para que os motoristas encontrem sua carga.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="origin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Origem</FormLabel>
                      <FormControl>
                        <Input placeholder="Cidade, Estado de partida" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destino</FormLabel>
                      <FormControl>
                        <Input placeholder="Cidade, Estado de chegada" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valor do Frete</FormLabel>
                      <FormControl>
                        <NumericInput 
                          format="currency"
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                          placeholder="0,00"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Carga</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Carga Seca, Grãos" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Peso</FormLabel>
                      <FormControl>
                         <NumericInput 
                          format="weight"
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                          placeholder="0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="materials"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Materiais Necessários (Opcional)</FormLabel>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                    {materials.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="materials"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição (Opcional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Informações adicionais sobre a carga, como tipo de veículo necessário, horários, etc."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Publicando...' : 'Publicar Carga'}
                  </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <AlertDialog open={isModerationAlertOpen} onOpenChange={setIsModerationAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Violação da Política de Contato</AlertDialogTitle>
            <AlertDialogDescription>
              {moderationReason}
              <br/><br/>
              Por favor, remova as informações de contato da descrição para poder publicar a carga.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsModerationAlertOpen(false)}>Entendi</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
