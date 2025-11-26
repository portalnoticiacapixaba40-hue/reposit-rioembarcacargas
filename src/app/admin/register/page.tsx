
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
import { doc, serverTimestamp, getDocs, collection, query, where } from 'firebase/firestore';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';


const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório."),
  email: z.string().email("Formato de e-mail inválido."),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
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
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    if (!auth || !firestore) {
      toast({ variant: 'destructive', title: 'Erro', description: 'Serviços do Firebase não estão prontos. Tente novamente em alguns segundos.' });
      return;
    }

    try {
      const adminQuery = query(collection(firestore, 'users'), where('role', '==', 'admin'));
      const adminSnapshot = await getDocs(adminQuery);

      if (!adminSnapshot.empty) {
        toast({
          variant: 'destructive',
          title: 'Registro Bloqueado',
          description: 'Já existe uma conta de administrador. Apenas uma é permitida.',
        });
        form.reset();
        return;
      }

      // This part is tricky. We need the user to be created to get the UID,
      // but we don't want to block the UI. The best approach is to let the auth
      // state change trigger the creation of the user document.
      // However, we need to pass the `name` and `role`. Awaiting here is a necessary evil
      // if the user document must be created atomically with user creation.
      // A better pattern would be a Cloud Function triggered on user creation.
      // Given the current structure, we'll keep the await but recognize it's a source of delay.
      // The most impactful change is for LOGIN, not necessarily registration.
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      if (user) {
        const userDocRef = doc(firestore, 'users', user.uid);
        const userData = {
          id: user.uid,
          name: data.name,
          email: data.email,
          role: 'admin',
          createdAt: serverTimestamp(),
        };
        // This is already non-blocking, which is good.
        setDocumentNonBlocking(userDocRef, userData);
      }
      
      toast({
        title: "Conta de Administrador Criada!",
        description: "Você será redirecionado para o painel.",
      });

      router.push('/admin/dashboard/users');

    } catch (error: any) {
       let description = "Ocorreu um erro, tente novamente.";
       if (error.code === 'auth/email-already-in-use') {
           description = "Este e-mail já está em uso. Tente fazer login.";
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
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl">Criar Conta de Administrador</CardTitle>
          <CardDescription>
            Crie a conta principal para gerenciar a plataforma. Esta ação só pode ser feita uma vez.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu Nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="seu@email.com" {...field} />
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
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Criando conta...' : 'Criar Conta de Administrador'}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Já tem uma conta?{' '}
            <Link href="/admin/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

    