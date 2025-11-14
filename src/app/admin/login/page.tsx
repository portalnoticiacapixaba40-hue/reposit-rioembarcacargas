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

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      user: '',
      password: '',
    },
  });
  
  useEffect(() => {
    if (!isUserLoading && user && user.email === ADMIN_EMAIL) {
      router.replace('/admin/dashboard');
    }
  }, [user, isUserLoading, router]);

  const onSubmit = async (data: LoginFormValues) => {
    if (!auth) {
        toast({ variant: "destructive", title: "Erro de autenticação", description: "Serviço de autenticação não disponível." });
        return;
    }
    
    if (data.user !== ADMIN_USER || data.password !== ADMIN_PASS) {
        toast({
            variant: "destructive",
            title: "Credenciais Inválidas",
            description: "Usuário ou senha incorretos. Acesso negado.",
        });
        return;
    }

    try {
      // Use o e-mail do administrador para autenticar, não o nome de usuário numérico.
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL, data.password);
      // O useEffect lidará com o redirecionamento em caso de login bem-sucedido.
    } catch (error: any) {
       let description = "Ocorreu um erro. Tente novamente.";
        if (error.code === 'auth/user-not-found') {
            // Se o usuário administrador não existir no Auth, redirecione para a página de registro para criá-lo.
            // A página de registro então tratará do redirecionamento.
            router.push('/admin/register');
            return;
        } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
             description = "E-mail ou senha inválidos.";
        }
      toast({
        variant: "destructive",
        title: "Erro no Login",
        description: description,
      });
    }
  };

  // Enquanto verifica o estado de autenticação ou se está redirecionando, mostra uma mensagem de carregamento.
  if (isUserLoading || (!isUserLoading && user && user.email === ADMIN_EMAIL)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  // Caso contrário, mostra o formulário de login.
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
        </CardContent>
      </Card>
    </div>
  );
}
