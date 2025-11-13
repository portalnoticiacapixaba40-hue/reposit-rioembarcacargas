'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TermsOfUsePage() {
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
            <CardTitle className="text-3xl font-bold text-center">Termos de Uso</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">1. Aceitação dos Termos</h2>
              <p>
                Ao se cadastrar e utilizar a plataforma EMBARCA CARGAS ("Plataforma"), você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concorda com estes termos, não utilize nossos serviços.
              </p>
            </section>
            
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">2. Descrição dos Serviços</h2>
              <p>
                A EMBARCA CARGAS é uma plataforma digital que conecta embarcadores (empresas que necessitam de transporte de cargas) e transportadores (caminhoneiros autônomos e transportadoras). Não nos responsabilizamos pelo transporte em si, atuando apenas como intermediários.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">3. Obrigações dos Usuários</h2>
              <p>
                Você concorda em fornecer informações verdadeiras, precisas e completas durante o cadastro e em manter essas informações atualizadas. Você é responsável por todas as atividades que ocorrem em sua conta e pela segurança de sua senha.
              </p>
               <p>É proibido usar a plataforma para fins ilegais, fraudulentos ou que violem os direitos de terceiros.</p>
            </section>
            
            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">4. Pagamentos e Taxas</h2>
              <p>
                A EMBARCA CARGAS cobra uma taxa de serviço de 1.8% sobre o valor de cada frete intermediado, que será deduzida no momento do pagamento ao transportador. Os pagamentos são processados através de parceiros, como o Mercado Livre. Todas as taxas serão claramente informadas antes da confirmação de uma transação.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">5. Isenção de Responsabilidade</h2>
              <p>
                A EMBARCA CARGAS não é parte do contrato de transporte entre o embarcador e o transportador. Não nos responsabilizamos pela execução do transporte, integridade da carga, pontualidade ou quaisquer danos que possam ocorrer. A negociação e a responsabilidade final são exclusivas das partes envolvidas.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">6. Propriedade Intelectual</h2>
              <p>
                Todo o conteúdo da plataforma, incluindo software, design, textos e logotipos, é de propriedade exclusiva da EMBARCA CARGAS e protegido por leis de propriedade intelectual.
              </p>
            </section>

             <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">7. Cancelamento e Suspensão da Conta</h2>
              <p>
                Reservamo-nos o direito de suspender ou cancelar sua conta, sem aviso prévio, caso você viole estes Termos de Uso ou se envolva em atividades que consideremos prejudiciais à plataforma ou a outros usuários.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">8. Alterações nos Termos</h2>
              <p>
                Podemos modificar estes Termos de Uso a qualquer momento. Notificaremos os usuários sobre alterações significativas. O uso contínuo da plataforma após as alterações constitui sua aceitação dos novos termos.
              </p>
               <p>Última atualização: 29 de Junho de 2024</p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
