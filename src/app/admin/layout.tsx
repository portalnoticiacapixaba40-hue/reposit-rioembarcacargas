import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-50">
        <Logo />
        <h1 className="text-xl font-semibold text-foreground/80">Painel Administrativo</h1>
        <div className="ml-auto">
            <Button variant="outline" asChild>
                <Link href="/">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                </Link>
            </Button>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-background">
        {children}
      </main>
    </div>
  );
}
