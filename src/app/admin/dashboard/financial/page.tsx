
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";


export default function AdminFinancialPage() {

  const handleFeeUpdate = () => {
    alert("Funcionalidade de atualização da taxa a ser implementada.");
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Configurações Financeiras</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30 p-4"
      >
        <div className="w-full">
          <Card className="bg-card/50">
            <CardHeader>
                <CardTitle>Taxas da Plataforma</CardTitle>
                <CardDescription>Ajuste a porcentagem da taxa de serviço cobrada em cada transação.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="fee">Taxa de Serviço (%)</Label>
                    <div className="flex items-center gap-2">
                        <Input id="fee" type="number" defaultValue="2.3" step="0.1" className="bg-background/30" />
                        <Button onClick={handleFeeUpdate}><Save className="mr-2"/> Salvar</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">O valor atual é 2.3%. Use ponto para decimais.</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
