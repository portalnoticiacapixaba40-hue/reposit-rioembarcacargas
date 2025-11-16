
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
import { useState, ChangeEvent }from 'react';
import { useToast } from "@/hooks/use-toast";
import { getStorage, ref, uploadBytes } from "firebase/storage";
import { useFirebaseApp } from "@/firebase";

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const firebaseApp = useFirebaseApp();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [isLogoUploading, setIsLogoUploading] = useState(false);
  const [isBannerUploading, setIsBannerUploading] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, setFile: (file: File | null) => void) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    } else {
      setFile(null);
    }
  };

  const handleUpload = async (file: File | null, path: string, setIsUploading: (is: boolean) => void) => {
    if (!file || !firebaseApp) {
      toast({
        variant: "destructive",
        title: "Nenhum arquivo selecionado ou serviço indisponível",
        description: "Por favor, escolha um arquivo para fazer o upload e tente novamente.",
      });
      return;
    }

    setIsUploading(true);
    try {
      const storage = getStorage(firebaseApp);
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      
      toast({
        title: "Upload bem-sucedido!",
        description: `O arquivo ${file.name} foi enviado. A alteração pode levar alguns instantes para aparecer no site.`,
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        variant: "destructive",
        title: "Erro no Upload",
        description: "Não foi possível enviar o arquivo. Tente novamente.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Identidade Visual</h1>
      </div>
      <div
        className="flex flex-1 justify-center rounded-lg border border-dashed shadow-sm border-muted-foreground/30 p-4"
      >
        <div className="w-full">
          <Card className="bg-card/50">
            <CardHeader>
                <CardTitle>Upload de Imagens</CardTitle>
                <CardDescription>Atualize o logo e o banner da página inicial.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="logo">Logo do Site</Label>
                    <div className="flex items-center gap-2">
                        <Input id="logo" type="file" className="bg-background/30" onChange={(e) => handleFileChange(e, setLogoFile)} accept="image/png, image/jpeg, image/svg+xml" />
                        <Button onClick={() => handleUpload(logoFile, 'site/logo', setIsLogoUploading)} disabled={isLogoUploading || !logoFile}>
                            <Upload className="mr-2"/> {isLogoUploading ? 'Enviando...' : 'Upload'}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem do logo principal. (PNG, JPG, SVG)</p>
                </div>
                 <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="banner">Banner da Página Inicial</Label>
                     <div className="flex items-center gap-2">
                        <Input id="banner" type="file" className="bg-background/30" onChange={(e) => handleFileChange(e, setBannerFile)} accept="image/png, image/jpeg" />
                        <Button onClick={() => handleUpload(bannerFile, 'site/banner', setIsBannerUploading)} disabled={isBannerUploading || !bannerFile}>
                            <Upload className="mr-2"/> {isBannerUploading ? 'Enviando...' : 'Upload'}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem de fundo do topo da página. (PNG, JPG)</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
