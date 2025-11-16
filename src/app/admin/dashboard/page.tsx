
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
import { useState, ChangeEvent } from 'react';
import { useToast } from "@/hooks/use-toast";
import { getStorage, ref, uploadBytes } from "firebase/storage";
import { useFirebaseApp } from "@/firebase";
import { Separator } from "@/components/ui/separator";

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const firebaseApp = useFirebaseApp();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [isLogoUploading, setIsLogoUploading] = useState(false);
  const [isBannerUploading, setIsBannerUploading] = useState(false);

  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<File | null>>) => (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setter(e.target.files[0]);
    } else {
      setter(null);
    }
  };

  const handleUpload = async (
    file: File | null,
    storagePath: string,
    setUploading: React.Dispatch<React.SetStateAction<boolean>>,
    itemName: string
  ) => {
    if (!file || !firebaseApp) {
      toast({
        variant: "destructive",
        title: `Nenhum arquivo de ${itemName} selecionado`,
        description: "Por favor, escolha um arquivo para fazer o upload.",
      });
      return;
    }

    setUploading(true);
    try {
      const storage = getStorage(firebaseApp);
      const storageRef = ref(storage, storagePath);
      await uploadBytes(storageRef, file);
      
      toast({
        title: `Upload de ${itemName} bem-sucedido!`,
        description: `O arquivo ${file.name} foi enviado. A alteração pode levar alguns instantes para aparecer no site.`,
      });
    } catch (error: any) {
      console.error(`${itemName} upload error:`, error);
      toast({
        variant: "destructive",
        title: `Erro no Upload de ${itemName}`,
        description: error.message || "Não foi possível enviar o arquivo. Tente novamente.",
      });
    } finally {
      setUploading(false);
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
            <CardContent className="space-y-8">
                <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="logo">Logo do Site</Label>
                    <div className="flex items-center gap-2">
                        <Input id="logo" type="file" className="bg-background/30" onChange={handleFileChange(setLogoFile)} accept="image/png, image/jpeg, image/svg+xml" />
                        <Button onClick={() => handleUpload(logoFile, 'site/logo', setIsLogoUploading, 'Logo')} disabled={isLogoUploading || !logoFile}>
                            <Upload className="mr-2"/> {isLogoUploading ? 'Enviando...' : 'Upload'}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem do logo principal. (PNG, JPG, SVG)</p>
                </div>
                
                <Separator />

                <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="banner">Banner da Página Inicial</Label>
                    <div className="flex items-center gap-2">
                        <Input id="banner" type="file" className="bg-background/30" onChange={handleFileChange(setBannerFile)} accept="image/png, image/jpeg, image/webp" />
                        <Button onClick={() => handleUpload(bannerFile, 'site/banner', setIsBannerUploading, 'Banner')} disabled={isBannerUploading || !bannerFile}>
                            <Upload className="mr-2"/> {isBannerUploading ? 'Enviando...' : 'Upload'}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem do banner principal. (PNG, JPG, WEBP)</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
