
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
import { getStorage, ref, uploadBytesResumable, UploadTaskSnapshot } from "firebase/storage";
import { useFirebaseApp } from "@/firebase";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const firebaseApp = useFirebaseApp();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [logoUploadProgress, setLogoUploadProgress] = useState<number | null>(null);
  const [bannerUploadProgress, setBannerUploadProgress] = useState<number | null>(null);

  const isLogoUploading = logoUploadProgress !== null && logoUploadProgress < 100;
  const isBannerUploading = bannerUploadProgress !== null && bannerUploadProgress < 100;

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
    setProgress: React.Dispatch<React.SetStateAction<number | null>>,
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

    setProgress(0); // Start progress
    try {
      const storage = getStorage(firebaseApp);
      const storageRef = ref(storage, storagePath);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on('state_changed',
        (snapshot: UploadTaskSnapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(progress);
        },
        (error) => {
          console.error(`${itemName} upload error:`, error);
          toast({
            variant: "destructive",
            title: `Erro no Upload de ${itemName}`,
            description: error.message || "Não foi possível enviar o arquivo. Tente novamente.",
          });
          setProgress(null); // Reset progress on error
        },
        () => {
          setProgress(100); // Mark as complete
          toast({
            title: `Upload de ${itemName} concluído!`,
            description: `A imagem já se encontra no ${itemName === 'Logo' ? 'site' : 'banner'}.`,
          });
          // Reset progress after a short delay to show completion
          setTimeout(() => setProgress(null), 2000);
        }
      );
    } catch (error: any) {
      console.error(`${itemName} upload setup error:`, error);
      toast({
        variant: "destructive",
        title: `Erro ao iniciar o Upload de ${itemName}`,
        description: error.message || "Não foi possível iniciar o envio. Tente novamente.",
      });
      setProgress(null);
    }
  };
  
  const getButtonText = (progress: number | null, isUploading: boolean, defaultText: string) => {
    if (isUploading) {
      return `Enviando... ${Math.round(progress || 0)}%`;
    }
    if (progress === 100) {
      return "Concluído!";
    }
    return defaultText;
  }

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
                <div className="grid w-full max-w-sm items-center gap-3">
                    <Label htmlFor="logo">Logo do Site</Label>
                    <div className="flex items-center gap-2">
                        <Input id="logo" type="file" className="bg-background/30" onChange={handleFileChange(setLogoFile)} accept="image/png, image/jpeg, image/svg+xml" disabled={isLogoUploading} />
                        <Button onClick={() => handleUpload(logoFile, 'site/logo', setLogoUploadProgress, 'Logo')} disabled={isLogoUploading || !logoFile}>
                            <Upload className="mr-2"/> {getButtonText(logoUploadProgress, isLogoUploading, 'Upload')}
                        </Button>
                    </div>
                    {isLogoUploading && <Progress value={logoUploadProgress} className="w-full" />}
                    <p className="text-xs text-muted-foreground">Substitua a imagem do logo principal. (PNG, JPG, SVG)</p>
                </div>
                
                <Separator />

                <div className="grid w-full max-w-sm items-center gap-3">
                    <Label htmlFor="banner">Banner da Página Inicial</Label>
                    <div className="flex items-center gap-2">
                        <Input id="banner" type="file" className="bg-background/30" onChange={handleFileChange(setBannerFile)} accept="image/png, image/jpeg, image/webp" disabled={isBannerUploading} />
                        <Button onClick={() => handleUpload(bannerFile, 'site/banner', setBannerUploadProgress, 'Banner')} disabled={isBannerUploading || !bannerFile}>
                            <Upload className="mr-2"/> {getButtonText(bannerUploadProgress, isBannerUploading, 'Upload')}
                        </Button>
                    </div>
                     {isBannerUploading && <Progress value={bannerUploadProgress} className="w-full" />}
                    <p className="text-xs text-muted-foreground">Substitua a imagem do banner principal. (PNG, JPG, WEBP)</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
