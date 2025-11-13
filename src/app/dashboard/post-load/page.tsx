'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const materials = [
    { id: 'corda', label: 'Corda' },
    { id: 'cantoneira', label: 'Cantoneira' },
    { id: 'cinta', label: 'Cinta com Catraca' },
    { id: 'lona', label: 'Lona' },
];

export default function PostLoadPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui iria a lógica para salvar os dados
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
          <form className="grid gap-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="origin">Origem</Label>
                <Input id="origin" placeholder="Cidade, Estado de partida" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="destination">Destino</Label>
                <Input id="destination" placeholder="Cidade, Estado de chegada" required />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="value">Valor do Frete (R$)</Label>
                    <Input id="value" type="number" placeholder="Ex: 2500,00" required/>
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="type">Tipo de Carga</Label>
                    <Input id="type" placeholder="Ex: Carga Seca, Grãos" required/>
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input id="weight" type="number" placeholder="Ex: 15000" required/>
                </div>
            </div>
            <div className="grid gap-4">
                 <div className="grid gap-2">
                    <Label>Materiais Necessários (Opcional)</Label>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        {materials.map(material => (
                             <div key={material.id} className="flex items-center space-x-2">
                                <Checkbox id={material.id} />
                                <Label htmlFor={material.id} className="font-normal cursor-pointer">{material.label}</Label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Descrição (Opcional)</Label>
                <Textarea id="description" placeholder="Informações adicionais sobre a carga, como tipo de veículo necessário, horários, etc." />
            </div>
            <div className="flex justify-end">
                <Button type="submit">Publicar Carga</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
