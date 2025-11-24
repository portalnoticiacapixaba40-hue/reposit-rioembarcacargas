
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Truck, CheckCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import Image from 'next/image';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="grid grid-cols-3 h-16 items-center bg-primary px-4 shadow-md">
        <div className="flex justify-start">
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground">
                <Menu className="h-8 w-8 text-black" />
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
        </div>

        <div className="flex justify-center">
            <Logo />
        </div>

        <div className="flex justify-end">
          {/* Espaço reservado para manter o alinhamento */}
        </div>
      </header>

      <section className="w-full">
        <div className="relative w-full h-auto">
            <Image
                src="https://i.ibb.co/kVXCcqnT/IMG-20251124-WA0082.jpg"
                alt="Banner promocional da Embarca Cargas"
                width={1080}
                height={1080}
                priority
                className="object-cover object-top w-full h-auto"
            />
        </div>
      </section>

      <main className="flex-1">
        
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
              <div className="w-full bg-transparent py-2 px-4 text-foreground mt-8">
                <p className="text-center text-xs">Porque dele, e por ele, e para ele são todas as coisas.</p>
                <p className="text-right text-xs">Romanos 11:36</p>
              </div>
            </div>
          </div>
        </section>

        <section id="shipper-benefits" className="w-full py-12 md:py-20 lg:py-24 bg-card/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Benefícios para o Embarcador</h2>
            </div>
            <div className="mx-auto max-w-4xl space-y-6 text-muted-foreground text-left md:text-lg">
                <p>
                    A plataforma oferece uma experiência operacional otimizada, garantindo rapidez e assertividade na contratação. A carga é divulgada de imediato, ampliando o alcance e acelerando o despacho. O ambiente inclui rastreabilidade via internet de frota, assegurando visibilidade total do trajeto e comunicação direta com a central. O processo é reforçado por cobertura securitária e por um fluxo totalmente transparente. Além disso, o embarcador conta com o programa FretCash, que apoia despesas básicas do motorista, fortalecendo a continuidade da viagem e reduzindo riscos.
                </p>
                <p>
                    A plataforma também está desenvolvendo um sistema de pagamentos totalmente intermediado, no qual o embarcador repassa o valor total da carga para a plataforma. O motorista recebe apenas o adiantamento de custos e, após a entrega, recebe o pagamento integral. Caso a carga não seja concluída, o valor retorna ao embarcador. Um ambiente seguro, auditável e projetado para reduzir fraudes e incertezas.
                </p>
            </div>
          </div>
        </section>

         <section id="driver-benefits" className="w-full py-12 md:py-20 lg:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Benefícios para o Transportador</h2>
            </div>
             <div className="mx-auto max-w-4xl space-y-6 text-muted-foreground text-left md:text-lg">
                <p>
                    O transportador acessa todas as cargas de forma igualitária, sem algoritmos que priorizem quem paga mais. As oportunidades são exibidas integralmente, permitindo escolhas estratégicas. O profissional conta ainda com conexão de internet integrada, mantendo contato com a plataforma em qualquer ponto da rota. O FretCash fornece apoio de custos imediato, garantindo alimentação, banho e pequenas despesas. Um ecossistema simples, transparente e competitivo de forma justa.
                </p>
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
