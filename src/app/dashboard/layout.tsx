'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  LogOut,
  Package,
  PlusCircle,
  Truck,
  Menu,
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
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const avatar = PlaceHolderImages.find((img) => img.id === 'avatar-2');
  
  // Default to driver to show the "available loads" page first
  const [userType, setUserType] = useState<'company' | 'driver'>('driver');

  const navItemsCompany = [
    { href: '/dashboard/my-loads', icon: Package, label: 'Minhas Cargas' },
    { href: '/dashboard/post-load', icon: PlusCircle, label: 'Publicar Carga' },
  ];

  const navItemsDriver = [
    { href: '/dashboard', icon: Home, label: 'Cargas Disponíveis' },
    { href: '/dashboard/my-loads', icon: Truck, label: 'Meus Fretes' },
  ];

  const navItems = userType === 'company' ? navItemsCompany : navItemsDriver;
  
  const handleUserTypeChange = (value: 'company' | 'driver') => {
    setUserType(value);
    // When switching profiles, navigate to the correct default page
    if (value === 'company') {
      router.push('/dashboard/my-loads');
    } else {
      router.push('/dashboard');
    }
  };

  const isActive = (href: string) => {
    // If it's the root dashboard page, check which user type it is
    if (pathname === '/dashboard') {
      return userType === 'driver' && href === '/dashboard';
    }
    // Special case for 'my-loads': it's used by both, but has different meanings.
    // We need to make sure it's highlighted for the correct user type's default view.
    if (pathname.startsWith('/dashboard/my-loads')) {
        return href === '/dashboard/my-loads';
    }
    // For company profile on my-loads, also highlight if path is root dashboard
    if (userType === 'company' && pathname === '/dashboard/my-loads') {
      return href === '/dashboard/my-loads';
    }
    return pathname.startsWith(href) && href !== '/dashboard';
  }

  // Redirect company user from driver's main page to their main page
  if (typeof window !== 'undefined' && userType === 'company' && pathname === '/dashboard') {
    router.replace('/dashboard/my-loads');
    return null; // or a loading spinner
  }
  
  // Redirect driver user from company's main page to their main page
  if (typeof window !== 'undefined' && userType === 'driver' && pathname === '/dashboard/post-load') {
    router.replace('/dashboard');
    return null; // or a loading spinner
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
             <div className="p-4 rounded-lg border bg-background">
                <Label className="text-sm font-medium">Simular Perfil</Label>
                 <RadioGroup value={userType} onValueChange={handleUserTypeChange} className="mt-2 space-y-1">
                    <div>
                        <RadioGroupItem value="driver" id="driver" className="peer sr-only" />
                        <Label htmlFor="driver" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-sm">
                            Motorista
                        </Label>
                    </div>
                     <div>
                        <RadioGroupItem value="company" id="company" className="peer sr-only" />
                        <Label htmlFor="company" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-sm">
                            Empresa
                        </Label>
                    </div>
                </RadioGroup>
             </div>
             <Button variant="ghost" className="w-full justify-start asChild">
                <Link href="/">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                </Link>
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
              <nav className="grid gap-2 text-lg font-medium">
                <Logo />
                {navItems.map((item) => (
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
                <Button variant="ghost" className="w-full justify-start asChild">
                    <Link href="/">
                        <LogOut className="mr-2 h-4 w-4" />
                        Sair
                    </Link>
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
                  {avatar && <AvatarImage src={avatar.imageUrl} alt="Avatar" />}
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Configurações</DropdownMenuItem>
              <DropdownMenuItem>Suporte</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">Sair</Link>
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
