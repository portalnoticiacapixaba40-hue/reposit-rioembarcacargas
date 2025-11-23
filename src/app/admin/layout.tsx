
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LogOut,
  Menu,
  Users,
  Package,
  Settings,
  ImageIcon,
  DollarSign,
  Coins,
} from 'lucide-react';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useEffect, useState } from 'react';


const navItems = [
  { href: '/admin/dashboard', icon: ImageIcon, label: 'Identidade Visual' },
  { href: '/admin/dashboard/users', icon: Users, label: 'Usuários' },
  { href: '/admin/dashboard/loads', icon: Package, label: 'Cargas' },
  { href: '/admin/dashboard/transactions', icon: DollarSign, label: 'Transações' },
  { href: '/admin/dashboard/fretecash', icon: Coins, label: 'Fretecash' },
  { href: '/admin/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isAdmin = userData?.role === 'admin';
  const isLoading = isUserLoading || isUserDataLoading;

  useEffect(() => {
    // Wait until loading is complete
    if (isLoading) {
      return;
    }
    
    // If not an admin and not on a public admin page, redirect to login
    if (!isAdmin && pathname !== '/admin/login' && pathname !== '/admin/register') {
      router.replace('/admin/login');
    }
    
    // If an admin is on the login/register page, redirect to the dashboard
    if (isAdmin && (pathname === '/admin/login' || pathname === '/admin/register')) {
      router.replace('/admin/dashboard');
    }

  }, [isLoading, isAdmin, pathname, router]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/admin/login');
    }
  };
  
  const isActive = (href: string) => {
    if (href === '/admin/dashboard') {
        return pathname === href;
    }
    // Make transactions link active for sub-routes
    if (href === '/admin/dashboard/transactions' && pathname.startsWith('/admin/dashboard/transactions')) {
      return true;
    }
     // Make fretecash link active for sub-routes
    if (href === '/admin/dashboard/fretecash' && pathname.startsWith('/admin/dashboard/fretecash')) {
      return true;
    }
    return pathname.startsWith(href) && href !== '/admin/dashboard';
  }
  
  // If the route is public (login/register), just render the children without the layout
  if (pathname === '/admin/login' || pathname === '/admin/register') {
    return <>{children}</>;
  }

  // While loading user auth state or user data, show a verification screen.
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground">Verificando permissões...</p>
        </div>
      </div>
    );
  }

  // If loading is finished but the user is not an admin, show access denied.
  // The useEffect will handle the redirect. This is a fallback UI.
  if (!isAdmin) {
    return (
         <div className="flex h-screen w-full items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground">Acesso negado. Redirecionando...</p>
            </div>
      </div>
    );
  }

  // If the user is the admin, render the dashboard.
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Logo />
          </div>
          <div className="flex-1">
             <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
               {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                        isActive(item.href)
                        ? 'bg-muted text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
               ))}
            </nav>
          </div>
          <div className="mt-auto p-4 space-y-4">
             <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sair
             </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <div className="flex-1">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0 md:hidden"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                  <SheetHeader>
                    <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
                  </SheetHeader>
                <nav className="grid gap-2 text-lg font-medium">
                  <Logo />
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsSheetOpen(false)}
                      className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 hover:text-foreground ${
                          isActive(item.href)
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto">
                  <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Sair
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex-1 flex justify-end">
            <Logo />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage src={user?.photoURL || undefined} alt="Avatar" />
                  <AvatarFallback>{user?.email?.slice(0, 2).toUpperCase() || 'AD'}</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Administrador</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background/90">
          {children}
        </main>
      </div>
    </div>
  );
}
