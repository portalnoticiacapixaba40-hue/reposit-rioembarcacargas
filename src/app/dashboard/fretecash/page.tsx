
'use client';

import { DollarSign } from 'lucide-react';

export default function FretecashPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Fretecash</h1>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
        <div className="flex flex-col items-center gap-1 text-center">
          <DollarSign className="h-12 w-12 text-muted-foreground" />
          <h3 className="text-2xl font-bold tracking-tight mt-4">Programa de Fidelidade Fretecash</h3>
          <p className="text-sm text-muted-foreground">Em breve, você poderá acompanhar seus benefícios e resgatar prêmios aqui!</p>
        </div>
      </div>
    </>
  );
}
