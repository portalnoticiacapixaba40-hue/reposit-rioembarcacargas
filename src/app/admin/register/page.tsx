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
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDocs, collection, serverTimestamp } from 'firebase/firestore';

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
        toast({ variant: "destructive", title: "Erro", description: "Serviços do Firebase não estão disponíveis." });
        return;
    }

    try {
      // Check if an admin already exists
      const adminsCollectionRef = collection(firestore, 'admins');
      const adminSnapshot = await getDocs(adminsCollectionRef);
      if (!adminSnapshot.empty) {
        toast({
          variant: "destructive",
          title: "Cadastro não permitido",
          description: "Um administrador já foi registrado para esta plataforma.",
        });
        return;
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      if (user) {
        // Create user document
        const userDocRef = doc(firestore, 'users', user.uid);
        const userData = {
          id: user.uid,
          name: data.name,
          email: data.email,
          role: 'admin',
          createdAt: serverTimestamp(),
        };
        await setDoc(userDocRef, userData);
        
        // Create admin role document
        const adminDocRef = doc(firestore, 'admins', user.uid);
        const adminData = {
          id: user.uid,
          name: data.name,
          email: data.email,
          createdAt: serverTimestamp(),
        }
        await setDoc(adminDocRef, adminData);
      }
      
      toast({
        title: "Conta de Administrador criada com sucesso!",
        description: "Você será redirecionado para o painel.",
      });
      router.push('/admin/dashboard');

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
          <Logo className="justify-center mb-4" />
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
                      <Input type="email" placeholder="m@exemplo.com" {...field} />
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
