'use client';

import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/admin/login');
    }
  };

  // Only show header with logout button on dashboard, not on login page
  const showHeader = pathname === '/admin/dashboard';

  return (
    <div className="flex min-h-screen w-full flex-col">
      {showHeader && (
        <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-50">
          <Logo />
          <h1 className="text-xl font-semibold text-foreground/80">Painel Administrativo</h1>
          <div className="ml-auto">
              <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
              </Button>
          </div>
        </header>
      )}
      <main className="flex flex-1 flex-col bg-background">
        {children}
      </main>
    </div>
  );
}
