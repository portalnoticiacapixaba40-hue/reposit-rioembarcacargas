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
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDocs, collection, query, where, serverTimestamp } from 'firebase/firestore';

const ADMIN_USER = "15278089717";
const ADMIN_EMAIL = `${ADMIN_USER}@embarcacargas.com`;
const ADMIN_PASS = "gabmar0325";

const registerSchema = z.object({
  user: z.string().refine(val => val === ADMIN_USER, { message: `Usuário deve ser '${ADMIN_USER}'.` }),
  password: z.string().refine(val => val === ADMIN_PASS, { message: `Senha inválida.` }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function AdminRegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      user: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    if (!auth || !firestore) {
        toast({ variant: "destructive", title: "Erro", description: "Serviços do Firebase não estão disponíveis." });
        return;
    }

    try {
      // Check if an admin already exists
      const usersAdminQuery = query(collection(firestore, 'users'), where('role', '==', 'admin'));
      const adminSnapshot = await getDocs(usersAdminQuery);
      if (!adminSnapshot.empty) {
        toast({
          variant: "destructive",
          title: "Cadastro não permitido",
          description: "Um administrador já foi registrado para esta plataforma.",
        });
        form.reset();
        router.push('/admin/login');
        return;
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, data.password);
      const user = userCredential.user;

      if (user) {
        // Create user document with admin role
        const userDocRef = doc(firestore, 'users', user.uid);
        const userData = {
          id: user.uid,
          name: "Administrador",
          email: user.email,
          role: 'admin',
          createdAt: serverTimestamp(),
        };
        // Use non-blocking write
        setDocumentNonBlocking(userDocRef, userData, { merge: true });
      }
      
      toast({
        title: "Conta de Administrador criada com sucesso!",
        description: "Você será redirecionado para o painel.",
      });
      router.push('/admin/dashboard');

    } catch (error: any) {
       let description = "Ocorreu um erro, tente novamente.";
       if (error.code === 'auth/email-already-in-use') {
           description = "A conta de administrador já existe. Tente fazer login.";
       }
      toast({
        variant: "destructive",
        title: "Erro ao criar conta",
        description: description,
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="mx-auto max-w-sm w-full bg-card/80 backdrop-blur-sm">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
             <Logo />
          </div>
          <CardTitle className="text-2xl">Registro de Administrador</CardTitle>
          <CardDescription>
            Crie a conta principal de administrador da plataforma.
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
                      <Input placeholder="Usuário fornecido" {...field} />
                    </FormControl>
                     <p className="text-xs text-muted-foreground">Use o usuário: {ADMIN_USER}</p>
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
                      <Input type="password" placeholder="Senha fornecida" {...field} />
                    </FormControl>
                    <p className="text-xs text-muted-foreground">Use a senha: {ADMIN_PASS}</p>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Criando conta...' : 'Criar Conta de Administrador'}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Já tem uma conta?{' '}
            <Link href="/admin/login" className="underline text-primary">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
