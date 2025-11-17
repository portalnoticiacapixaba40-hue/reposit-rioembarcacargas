
'use client';

import { User } from 'lucide-react';

export default function ProfilePage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Meu Perfil</h1>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm p-12">
        <div className="flex flex-col items-center gap-1 text-center">
          <User className="h-12 w-12 text-muted-foreground" />
          <h3 className="text-2xl font-bold tracking-tight mt-4">Página de Perfil</h3>
          <p className="text-sm text-muted-foreground">Esta área está em desenvolvimento. Em breve, você poderá gerenciar seus dados aqui.</p>
        </div>
      </div>
    </>
  );
}
