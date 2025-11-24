
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { LoadData } from "./LoadCard";

const updateStatusSchema = z.object({
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  location: z.string().min(3, "A localização é obrigatória."),
  situation: z.string().min(3, "A situação é obrigatória."),
});

type UpdateStatusFormValues = z.infer<typeof updateStatusSchema>;

interface UpdateStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateStatusFormValues) => void;
  load: LoadData;
}

export function UpdateStatusModal({ isOpen, onClose, onSubmit, load }: UpdateStatusModalProps) {
  const form = useForm<UpdateStatusFormValues>({
    resolver: zodResolver(updateStatusSchema),
    defaultValues: {
      location: "",
      situation: "",
      latitude: undefined,
      longitude: undefined,
    },
  });
  
  const handleFormSubmit = (data: UpdateStatusFormValues) => {
    // Attempt to get real location, fall back to mock data
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onSubmit({ ...data, latitude, longitude });
        form.reset();
      },
      (error) => {
        console.warn("Could not get geolocation, using mock data.", error);
        const mockData = {
          ...data,
          latitude: -20.2848, // Mock Latitude for Serra, ES
          longitude: -40.3089, // Mock Longitude for Serra, ES
        };
        onSubmit(mockData);
        form.reset();
      },
      {
        enableHighAccuracy: true,
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Atualizar Status da Viagem</DialogTitle>
          <DialogDescription>
            Informe o status atual da carga ID: {load.id.substring(0,8).toUpperCase()}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Localização Atual</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Serra, ES, Posto TIGRÃO" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="situation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Situação da Carga</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Ex: Parado para abastecimento, previsão de chegada às 18h." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary">
                        Cancelar
                    </Button>
                </DialogClose>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Enviando...' : 'Enviar Atualização'}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
