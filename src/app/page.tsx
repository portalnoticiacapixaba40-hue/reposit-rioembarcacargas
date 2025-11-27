
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Logo from '@/components/Logo';
import Image from 'next/image';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="flex h-16 items-center bg-background shadow-md">
        <div className="container mx-auto flex items-center gap-2">
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                <Menu className="h-8 w-8" />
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
            <div className="w-36 text-foreground text-[10px] leading-tight font-bold font-sans">
              <p>Que toda honra e</p>
              <p>toda glória seja</p>
              <p>dada a Deus.</p>
            </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full overflow-hidden">
            <div className="relative w-full">
                <Image
                    src="https://i.ibb.co/DmXbQ2F/IMG-20251124-WA0082.jpg"
                    alt="Banner promocional da Embarca Cargas"
                    width={1080}
                    height={560}
                    className="w-full h-auto"
                    priority
                />
            </div>
        </section>
        
        <section id="actions-and-benefits" className="w-full py-12 md:py-16 lg:py-20 bg-card/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-8 text-center">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/login">Entrar</Link>
                </Button>
                <Button size="lg" asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  <Link href="/register">Cadastrar</Link>
                </Button>
              </div>
              <p className="font-bold text-foreground max-w-md">
                Simplificando a logística de quem envia e acelerando o trabalho de quem transporta.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center border-t bg-background">
        <div className="container mx-auto flex flex-col sm:flex-row items-center gap-2">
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
        </div>
      </footer>
    </div>
  );
}
