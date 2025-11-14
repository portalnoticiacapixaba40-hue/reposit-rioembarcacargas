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
import { Upload } from "lucide-react";


export default function AdminDashboardPage() {

  // TODO: Implement image upload functionality
  const handleLogoUpload = () => {
    alert("Funcionalidade de upload do logo a ser implementada.");
  }
  
  const handleBannerUpload = () => {
     alert("Funcionalidade de upload do banner a ser implementada.");
  }

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Gerenciamento de Conteúdo</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm"
      >
        <div className="w-full p-6">
          <Card>
            <CardHeader>
                <CardTitle>Upload de Imagens</CardTitle>
                <CardDescription>Atualize o logo e o banner da página inicial.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="logo">Logo do Site</Label>
                    <div className="flex items-center gap-2">
                        <Input id="logo" type="file" disabled />
                        <Button onClick={handleLogoUpload} disabled><Upload className="mr-2"/> Upload</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem do logo principal.</p>
                </div>
                 <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="banner">Banner da Página Inicial</Label>
                     <div className="flex items-center gap-2">
                        <Input id="banner" type="file" disabled />
                        <Button onClick={handleBannerUpload} disabled><Upload className="mr-2"/> Upload</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem de fundo do topo da página.</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
