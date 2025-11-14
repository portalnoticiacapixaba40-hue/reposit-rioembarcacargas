'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Logo from '@/components/Logo';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useEffect } from 'react';

const loginSchema = z.object({
  user: z.string().min(1, "O usuário é obrigatório."),
  password: z.string().min(1, "A senha é obrigatória."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const ADMIN_USER = "15278089717";
const ADMIN_EMAIL = `${ADMIN_USER}@embarcacargas.com`;
const ADMIN_PASS = "gabmar0325";

export default function AdminLoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // Redirect if the user is already the logged-in admin
    if (!isUserLoading && user && user.email === ADMIN_EMAIL) {
      router.replace('/admin/dashboard');
    }
  }, [user, isUserLoading, router]);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      user: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    if (!auth) {
        toast({ variant: "destructive", title: "Erro de autenticação", description: "Serviço de autenticação não disponível." });
        return;
    }
    
    // Validate the user, but use the full email for authentication
    if (data.user !== ADMIN_USER || data.password !== ADMIN_PASS) {
        toast({
            variant: "destructive",
            title: "Credenciais Inválidas",
            description: "Usuário ou senha incorretos. Acesso negado.",
        });
        return;
    }

    try {
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL, data.password);
      // The useEffect will handle the redirect on successful login.
    } catch (error: any) {
       let description = "Ocorreu um erro. Tente novamente.";
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            description = "E-mail ou senha inválidos. Apenas administradores podem acessar. Se a conta ainda não foi criada, acesse a página de registro.";
        }
      toast({
        variant: "destructive",
        title: "Erro no Login",
        description: description,
      });
    }
  };

  // If we are checking for the user, or if the user is the admin (and is being redirected by useEffect), show a loading/redirecting message.
  if (isUserLoading || (!isUserLoading && user && user.email === ADMIN_EMAIL)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p className="text-muted-foreground">Redirecionando...</p>
      </div>
    );
  }

  // Otherwise, show the login form for non-admin users or if no user is logged in.
  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="mx-auto max-w-sm w-full bg-card/80 backdrop-blur-sm">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl">Login do Administrador</CardTitle>
          <CardDescription>
            Acesse o painel de gerenciamento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="user"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Usuário</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Seu usuário"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Sua senha" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? 'Entrando...' : 'Login'}
              </Button>
            </form>
          </Form>
           <div className="mt-4 text-center text-sm">
            Não tem uma conta de administrador?{' '}
            <Link href="/admin/register" className="underline text-primary">
              Crie a conta aqui
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
