
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Truck, User, Star } from 'lucide-react';
import Logo from '@/components/Logo';
import { useEffect, useState } from 'react';
import { useFirebaseApp } from '@/firebase';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';

export default function Home() {
  const placeholderHero = PlaceHolderImages.find((img) => img.id === 'truck-on-road');
  const [heroImageUrl, setHeroImageUrl] = useState(placeholderHero?.imageUrl);
  const firebaseApp = useFirebaseApp();


  useEffect(() => {
    const fetchBannerUrl = async () => {
      if (firebaseApp) {
        try {
          const storage = getStorage(firebaseApp);
          const bannerRef = ref(storage, 'site/banner');
          const url = await getDownloadURL(bannerRef);
          setHeroImageUrl(url);
        } catch (error: any) {
          if (error.code === 'storage/object-not-found') {
            console.log("Banner não encontrado no Firebase Storage, usando imagem de exemplo.");
            // Keep the placeholder if the banner is not found
            if (placeholderHero?.imageUrl) {
                setHeroImageUrl(placeholderHero.imageUrl);
            }
          } else {
            console.error("Erro ao buscar banner do Firebase Storage:", error);
             if (placeholderHero?.imageUrl) {
                setHeroImageUrl(placeholderHero.imageUrl);
            }
          }
        }
      }
    };

    fetchBannerUrl();
  }, [firebaseApp, placeholderHero]);

  const benefits = [
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: 'Gestão de Cargas Simplificada',
      description: 'Facilita a gestão de cargas para empresas e embarcadores, otimizando todo o processo.',
    },
    {
      icon: <User className="h-8 w-8 text-primary" />,
      title: 'Melhor Gerenciamento para Transportadores',
      description: 'Oferece ferramentas para transportadores gerenciarem seus fretes com mais eficiência.',
    },
    {
      icon: <Star className="h-8 w-8 text-primary" />,
      title: 'Foco Regional no Espírito Santo',
      description: 'Domínio total do transporte no Espírito Santo, com atuação especializada para o estado.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between bg-primary-foreground/5 backdrop-blur-sm px-4 shadow-md">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-white/10 hover:text-foreground">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-background/90 p-6">
            <SheetHeader>
                <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 text-lg font-medium mt-8">
              <Link href="/login" className="py-2 text-foreground hover:text-primary">
                Entrar
              </Link>
              <Link href="/register" className="py-2 text-foreground hover:text-primary">
                Cadastrar
              </Link>
              <Link href="/privacy" className="py-2 text-foreground hover:text-primary">
                Política de Privacidade
              </Link>
              <Link href="/terms" className="py-2 text-foreground hover:text-primary">
                Termos de Uso
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <Logo />
        <div className="w-10"></div>
      </header>

      <main className="flex-1 pt-16">
        <section className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh]">
          {heroImageUrl && (
            <Image
              src={heroImageUrl}
              alt={placeholderHero?.description || 'Caminhão na estrada'}
              fill
              className="object-cover"
              priority
              data-ai-hint={placeholderHero?.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
        </section>
        
        <section className="w-full py-8 md:py-12 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
                <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/login">Entrar</Link>
                </Button>
                <Button size="lg" asChild variant="secondary">
                  <Link href="/register">Cadastrar</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="benefits" className="w-full py-12 md:py-20 lg:py-24 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Conectando Cargas e Transportadores com Eficiência</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Nossa plataforma moderna foi desenhada para otimizar a logística, com um forte domínio regional no Espírito Santo.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-10 sm:grid-cols-1 md:gap-12 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-center text-center gap-3 p-6 rounded-lg bg-background/50">
                  <div className="bg-primary/10 p-3 rounded-full">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background">
        <p className="text-xs text-muted-foreground">&copy; 2024 EMBARCA CARGAS. Todos os direitos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/admin/login" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            Painel do Administrador
          </Link>
          <Link href="/terms" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            Termos de Serviço
          </Link>
          <Link href="/privacy" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            Política de Privacidade
          </Link>
        </nav>
      </footer>
    </div>
  );
}
