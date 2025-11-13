import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function PostLoadPage() {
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
          <form className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="origin">Origem</Label>
                <Input id="origin" placeholder="Cidade, Estado de partida" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="destination">Destino</Label>
                <Input id="destination" placeholder="Cidade, Estado de chegada" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="value">Valor do Frete (R$)</Label>
                    <Input id="value" type="number" placeholder="Ex: 2500,00" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="type">Tipo de Carga</Label>
                    <Input id="type" placeholder="Ex: Carga Seca, Grãos" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input id="weight" type="number" placeholder="Ex: 15000" />
                </div>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="description">Descrição (Opcional)</Label>
                <Textarea id="description" placeholder="Informações adicionais sobre a carga, como tipo de veículo necessário, horários, etc." />
            </div>
            <div className="flex justify-end">
                <Button>Publicar Carga</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
