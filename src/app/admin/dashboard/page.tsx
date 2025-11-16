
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

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const firebaseApp = useFirebaseApp();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [isLogoUploading, setIsLogoUploading] = useState(false);
  const [isBannerUploading, setIsBannerUploading] = useState(false);

  const handleLogoFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogoFile(e.target.files[0]);
    } else {
      setLogoFile(null);
    }
  };
  
  const handleBannerFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setBannerFile(e.target.files[0]);
    } else {
      setBannerFile(null);
    }
  };

  const handleLogoUpload = async () => {
    if (!logoFile || !firebaseApp) {
      toast({
        variant: "destructive",
        title: "Nenhum arquivo de logo selecionado",
        description: "Por favor, escolha um arquivo para fazer o upload.",
      });
      return;
    }

    setIsLogoUploading(true);
    try {
      const storage = getStorage(firebaseApp);
      const storageRef = ref(storage, 'site/logo');
      await uploadBytes(storageRef, logoFile);
      
      toast({
        title: "Upload do logo bem-sucedido!",
        description: `O arquivo ${logoFile.name} foi enviado.`,
      });
    } catch (error: any) {
      console.error("Logo upload error:", error);
      toast({
        variant: "destructive",
        title: "Erro no Upload do Logo",
        description: error.message || "Não foi possível enviar o arquivo. Tente novamente.",
      });
    } finally {
      setIsLogoUploading(false);
    }
  };

  const handleBannerUpload = async () => {
    if (!bannerFile || !firebaseApp) {
      toast({
        variant: "destructive",
        title: "Nenhum arquivo de banner selecionado",
        description: "Por favor, escolha um arquivo para fazer o upload.",
      });
      return;
    }

    setIsBannerUploading(true);
    try {
      const storage = getStorage(firebaseApp);
      const storageRef = ref(storage, 'site/banner');
      await uploadBytes(storageRef, bannerFile);
      
      toast({
        title: "Upload do banner bem-sucedido!",
        description: `O arquivo ${bannerFile.name} foi enviado.`,
      });
    } catch (error: any) {
      console.error("Banner upload error:", error);
      toast({
        variant: "destructive",
        title: "Erro no Upload do Banner",
        description: error.message || "Não foi possível enviar o arquivo. Tente novamente.",
      });
    } finally {
      setIsBannerUploading(false);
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
                        <Input id="logo" type="file" className="bg-background/30" onChange={handleLogoFileChange} accept="image/png, image/jpeg, image/svg+xml" />
                        <Button onClick={handleLogoUpload} disabled={isLogoUploading || !logoFile}>
                            <Upload className="mr-2"/> {isLogoUploading ? 'Enviando...' : 'Upload'}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Substitua a imagem do logo principal. (PNG, JPG, SVG)</p>
                </div>
                 <div className="grid w-full max-w-sm items-center gap-2">
                    <Label htmlFor="banner">Banner da Página Inicial</Label>
                     <div className="flex items-center gap-2">
                        <Input id="banner" type="file" className="bg-background/30" onChange={handleBannerFileChange} accept="image/png, image/jpeg" />
                        <Button onClick={handleBannerUpload} disabled={isBannerUploading || !bannerFile}>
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
