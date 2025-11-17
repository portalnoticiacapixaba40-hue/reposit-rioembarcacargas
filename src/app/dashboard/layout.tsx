
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  LogOut,
  Package,
  PlusCircle,
  Truck,
  Menu,
  DollarSign,
  User as UserIcon,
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth, useDoc, useFirestore, useUser, useMemoFirebase, } from '@/firebase';
import { signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

const ADMIN_EMAIL = '15278089717@embarcacargas.com';

const getInitials = (name: string | null | undefined): string => {
  if (!name) return 'U';
  const nameParts = name.split(' ');
  const firstInitial = nameParts[0] ? nameParts[0][0] : '';
  const lastInitial = nameParts.length > 1 && nameParts[nameParts.length - 1] ? nameParts[nameParts.length - 1][0] : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const [userRole, setUserRole] = useState<string | null>(null);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  useEffect(() => {
    if (userData) {
      setUserRole(userData.role);
    }
  }, [userData]);
  
  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  const navItemsCompany = [
    { href: '/dashboard/my-loads', icon: Package, label: 'Minhas Cargas' },
    { href: '/dashboard/post-load', icon: PlusCircle, label: 'Publicar Carga' },
  ];

  const navItemsDriver = [
    { href: '/dashboard', icon: Home, label: 'Cargas Disponíveis' },
    { href: '/dashboard/my-loads', icon: Truck, label: 'Meus Fretes' },
    { href: '/dashboard/fretecash', icon: DollarSign, label: 'FRETECASH' },
  ];
  
  const isLoading = isUserLoading || isUserDataLoading;
  const isUserAdmin = user?.email === ADMIN_EMAIL;
  
  let navItems = [];
  if (!isLoading) {
    if (userRole === 'company') {
      navItems = navItemsCompany;
    } else {
      navItems = navItemsDriver;
    }
  }
  
  const isActive = (href: string) => {
     if (pathname === '/dashboard' && href === '/dashboard') {
      return true;
    }
    return href !== '/dashboard' && pathname.startsWith(href);
  }
  
  useEffect(() => {
    if (isLoading) return; // Wait until all user data is loaded

    if (!user) {
      // If no user, redirect to home
      router.replace('/');
      return;
    }

    // IMPORTANT: Do not run redirection logic if the user is the admin.
    // This prevents this layout from interfering with the admin layout.
    if (isUserAdmin) return;

    if (userRole === 'company' && pathname === '/dashboard') {
      router.replace('/dashboard/my-loads');
      return; 
    }
    
    if (userRole === 'driver' && (pathname === '/dashboard/post-load')) {
      router.replace('/dashboard');
      return;
    }
  }, [user, userRole, isLoading, isUserAdmin, pathname, router]);


  if (isLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  // If the user is an admin, don't render this layout.
  // The admin layout will take over. A loading/redirect message can be shown.
  if (isUserAdmin) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Redirecionando para o painel de administração...</p>
      </div>
    )
  }


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Logo />
          </div>
          <div className="flex-1">
             <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {isLoading ? (
                <>
                  <Skeleton className="h-10 w-full mb-2" />
                  <Skeleton className="h-10 w-full" />
                </>
              ) : navItems.map((item) => (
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
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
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
                {isLoading ? (
                  <>
                    <Skeleton className="h-12 w-full mb-2" />
                    <Skeleton className="h-12 w-full" />
                  </>
                ) : navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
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
          <div className="w-full flex-1">
            {/* Can add search bar here if needed */}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {getInitials(userData?.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{userData?.name || 'Minha Conta'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/dashboard/profile')}>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
