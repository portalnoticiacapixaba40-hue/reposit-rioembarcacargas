
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Truck, CheckCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import Image from 'next/image';

export default function Home() {

  const shipperBenefits = [
    {
      title: 'PUBLICAÇÃO SIMPLIFICADA',
      description: 'Interface direta que permite cadastrar cargas em poucos passos, reduzindo o ciclo operacional e eliminando gargalos na contratação de transporte.',
    },
    {
      title: 'MATCHING INTELIGENTE',
      description: 'A plataforma conecta automaticamente a carga ao transportador ideal, gerando maior assertividade logística.',
    },
    {
      title: 'VISIBILIDADE OPERACIONAL',
      description: 'Acompanhamento em tempo real do status da carga, fortalecendo controle, previsibilidade e tomada de decisão.',
    },
     {
      title: 'REDUÇÃO DE CUSTOS',
      description: 'Com mais transportadores disponíveis, o embarcador tem melhor negociação e otimiza fretes.',
    },
    {
      title: 'COMPLIANCE E SEGURANÇA',
      description: 'Cadastro validado dos profissionais e veículos, garantindo contratação com menor risco jurídico e operacional.',
    },
  ];

  const driverBenefits = [
    {
      title: 'MAIS ACESSO A CARGAS',
      description: 'Aumento direto no fluxo de oportunidades de frete, reduzindo tempo ocioso e ampliando o giro operacional.',
    },
    {
      title: 'CONTRATAÇÃO TRANSPARENTE',
      description: 'Informações claras sobre rotas, valores e prazos, fortalecendo previsibilidade de receita.',
    },
    {
      title: 'GESTÃO UNIFICADA',
      description: 'Todos os fretes, histórico e documentação organizados em um único ambiente.',
    },
     {
      title: 'FIDELIDADE EMBARCA+',
      description: 'A cada duas cargas concluídas, o transportador ganha um banho gratuito em postos parceiros distribuídos pelo Brasil, incentivando recorrência e elevando a experiência do usuário.',
    },
    {
      title: 'MAIOR SEGURANÇA COMERCIAL',
      description: 'Embarcadores verificados reduzem riscos de calotes, divergências operacionais e cargas problemáticas.',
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
        <div className="flex-1 flex justify-center">
             <Logo />
        </div>
        <div className="w-10"></div>
      </header>

      <main className="flex-1">
        <section className="w-full pt-16 md:pt-24 lg:pt-32 pb-12 md:pb-20 relative">
            <div className="absolute inset-0">
                <Image
                    src="https://i.ibb.co/whFBbkGj/um-motorista-feliz-esta-dando-sinal-de-positivo-para-o-envio-no-prazo-enquanto-esta-parado-na-frente.webp"
                    alt="Motorista de caminhão feliz em frente ao seu veículo"
                    fill
                    className="object-cover opacity-20"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
            </div>
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center gap-4 text-center">
               <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
                A conexão que seu negócio precisa.
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Otimize sua logística, encontre as melhores cargas e transportadores em um só lugar. Rápido, seguro e eficiente.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md mt-6">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/login">Entrar</Link>
                </Button>
                <Button size="lg" asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  <Link href="/register">Cadastrar</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="shipper-benefits" className="w-full py-12 md:py-20 lg:py-24 bg-card/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">PARA O EMBARCADOR</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Empresas que precisam transportar cargas encontram a solução ideal para otimizar a logística e reduzir custos.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {shipperBenefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-start text-left gap-3 p-6 rounded-lg bg-background/50">
                  <div className="bg-primary/10 p-3 rounded-full mb-2">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

         <section id="driver-benefits" className="w-full py-12 md:py-20 lg:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">PARA O TRANSPORTADOR / MOTORISTA</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Mais fretes, menos burocracia e mais segurança para você que está na estrada.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {driverBenefits.map((benefit, index) => (
                <div key={index} className="flex flex-col items-start text-left gap-3 p-6 rounded-lg bg-card/50 border">
                   <div className="bg-primary/10 p-3 rounded-full mb-2">
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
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
