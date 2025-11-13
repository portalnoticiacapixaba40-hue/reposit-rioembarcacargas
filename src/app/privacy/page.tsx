'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-secondary min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a página inicial
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">Política de Privacidade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">1. Introdução</h2>
              <p>
                Bem-vindo à EMBARCA CARGAS. A sua privacidade é de extrema importância para nós. Esta Política de Privacidade explica como coletamos, usamos, compartilhamos e protegemos suas informações pessoais quando você utiliza nossa plataforma e serviços.
              </p>
            </section>
            
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">2. Informações que Coletamos</h2>
              <p>
                Coletamos informações que você nos fornece diretamente, como nome, e-mail, telefone, CPF/CNPJ e informações de pagamento ao se cadastrar e utilizar nossos serviços. Também coletamos dados gerados durante o uso da plataforma, como detalhes de cargas, rotas e transações financeiras.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">3. Como Usamos Suas Informações</h2>
              <p>
                Utilizamos suas informações para:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-4">
                <li>Operar, manter e melhorar nossa plataforma e serviços.</li>
                <li>Processar transações e enviar informações relacionadas, como confirmações e faturas.</li>
                <li>Facilitar a comunicação entre embarcadores e transportadores.</li>
                <li>Enviar notificações técnicas, atualizações, alertas de segurança e mensagens de suporte e administrativas.</li>
                <li>Responder aos seus comentários, perguntas e solicitações, além de fornecer suporte ao cliente.</li>
              </ul>
            </section>
            
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">4. Compartilhamento de Informações</h2>
              <p>
                Não compartilhamos suas informações pessoais com terceiros, exceto nas seguintes circunstâncias:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-4">
                <li>Com seu consentimento explícito.</li>
                <li>Para processamento de pagamentos através de nossos parceiros integrados, como o Mercado Livre.</li>
                <li>Para cumprir com obrigações legais, regulatórias ou solicitações governamentais.</li>
                <li>Para proteger os direitos, a propriedade ou a segurança da EMBARCA CARGAS, de nossos usuários ou do público.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">5. Segurança dos Dados</h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum sistema é 100% seguro, e não podemos garantir a segurança absoluta de suas informações.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">6. Seus Direitos</h2>
              <p>
                Você tem o direito de acessar, corrigir ou excluir suas informações pessoais a qualquer momento através das configurações de sua conta ou entrando em contato conosco.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">7. Alterações a esta Política</h2>
              <p>
                Podemos atualizar esta Política de Privacidade de tempos em tempos. Notificaremos você sobre quaisquer alterações publicando a nova política em nossa plataforma. Recomendamos que você revise esta página periodicamente para se manter informado.
              </p>
            </section>
            
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">8. Contato</h2>
              <p>
                Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco através de nossos canais de suporte.
              </p>
              <p>Última atualização: 29 de Junho de 2024</p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
