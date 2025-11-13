'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Truck, Users, ShieldCheck } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Logo from '@/components/Logo';
import { useUser, useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image-2');
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const features = [
    {
      icon: <Truck className="h-10 w-10 text-primary" />,
      title: 'Publique e Encontre Cargas',
      description: 'Empresas publicam cargas e caminhoneiros encontram os melhores fretes de forma rápida e eficiente.',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'Conexão Direta',
      description: 'Comunicação em tempo real entre embarcadoras e motoristas através de nosso chat integrado.',
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: 'Pagamentos Seguros',
      description: 'Transações seguras e transparentes com a integração do Mercado Livre e taxas competitivas.',
    },
  ];

  const handleDashboardRedirect = () => {
    if (!isUserLoading) {
      if (user) {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 border-b">
        <Logo />
        <nav className="ml-auto flex gap-4 sm:gap-6">
          {isUserLoading ? null : user ? (
            <Button onClick={handleDashboardRedirect}>Painel</Button>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Cadastre-se</Link>
              </Button>
            </>
          )}
           <Button variant="outline" asChild>
            <Link href="/admin/login">Admin</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative w-full h-screen flex items-center justify-center text-center">
           <div className="absolute inset-0 bg-black/50 z-10"></div>
           {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="container px-4 md:px-6 relative z-20">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  A Rota Certa para sua Carga
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                  EMBARCA CARGAS é a ponte digital que une embarcadoras a caminhoneiros e transportadoras, otimizando a logística do Brasil.
                </p>
              </div>
              <div className="space-x-4 pt-4">
                <Button size="lg" asChild>
                  <Link href="/register">Começar Agora</Link>
                </Button>
                 <Button size="lg" variant="secondary" asChild>
                  <Link href="#features">Saber Mais</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Nossos Recursos</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Feito para Simplificar a Logística</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Nossa plataforma oferece as ferramentas que você precisa para gerenciar suas operações de frete com total controle e segurança.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center gap-2">
                  {feature.icon}
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Pronto para otimizar suas entregas?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Junte-se a milhares de empresas e motoristas que já estão transformando sua logística.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button asChild className="w-full" size="lg">
                <Link href="/register">
                  Crie sua conta gratuita
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background">
        <p className="text-xs text-muted-foreground">&copy; 2024 EMBARCA CARGAS. Todos os direitos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Termos de Serviço
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Política de Privacidade
          </Link>
        </nav>
      </footer>
    </div>
  );
}