
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, ChangeEvent } from 'react';
import { useToast } from "@/hooks/use-toast";
import { getStorage, ref, uploadBytesResumable, UploadTaskSnapshot, getDownloadURL } from "firebase/storage";
import { useFirebaseApp } from "@/firebase";
import { Progress } from "@/components/ui/progress";
import { useLogoUrl } from "@/hooks/useLogoUrl";

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const firebaseApp = useFirebaseApp();
  const [logoUploadProgress, setLogoUploadProgress] = useState<number | null>(null);
  const { setLogoUrl } = useLogoUrl();
  
  const isLogoUploading = logoUploadProgress !== null && logoUploadProgress < 100;

  const handleUpload = (
    file: File | null,
    storagePath: string,
    setProgress: React.Dispatch<React.SetStateAction<number | null>>,
    itemName: string
  ) => {
    if (!file || !firebaseApp) {
      if (!file) {
        toast({
          variant: "destructive",
          title: `Nenhum arquivo de ${itemName} selecionado`,
          description: "Por favor, escolha um arquivo para fazer o upload.",
        });
      }
      return;
    }

    setProgress(0);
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
        setProgress(null);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setLogoUrl(downloadURL); // Update the global state with the new URL
          setProgress(100);
          toast({
            title: `Upload de ${itemName} concluído!`,
            description: `A imagem do ${itemName} foi atualizada com sucesso.`,
          });
          setTimeout(() => setProgress(null), 2000); 
        });
      }
    );
  };

  const handleFileChangeAndUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleUpload(file, 'site/logo', setLogoUploadProgress, 'Logo');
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
                <CardDescription>Atualize o logo da plataforma.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="grid w-full max-w-sm items-center gap-3">
                    <Label htmlFor="logo">Logo do Site</Label>
                    <Input 
                      id="logo" 
                      type="file" 
                      className="bg-background/30 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer" 
                      onChange={handleFileChangeAndUpload} 
                      accept="image/png, image/jpeg, image/svg+xml" 
                      disabled={isLogoUploading} 
                    />
                    {logoUploadProgress !== null && (
                      <div className="space-y-2">
                        <Progress value={logoUploadProgress} className="w-full" />
                        <p className="text-xs text-muted-foreground text-center">
                          {isLogoUploading ? `Enviando... ${Math.round(logoUploadProgress)}%` : 'Concluído!'}
                        </p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">Escolha um arquivo para iniciar o upload automático. (PNG, JPG, SVG)</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
