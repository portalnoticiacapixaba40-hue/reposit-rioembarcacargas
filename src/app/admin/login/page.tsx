'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/Logo';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const ADMIN_USER = "15278089717";
const ADMIN_EMAIL_FOR_FIREBASE = "admin@embarcacargas.com";
const ADMIN_PASSWORD_CHECK = "gabmar0325"; // Used only for the initial visible check

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const [username, setUsername] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Step 1: Check the visible username and password against the fixed credentials
    if (username !== ADMIN_USER || pass !== ADMIN_PASSWORD_CHECK) {
       setError('Credenciais de administrador inválidas.');
       setIsLoading(false);
       return;
    }

    if (!auth) {
        setError('Serviço de autenticação não está disponível.');
        setIsLoading(false);
        return;
    }

    try {
      // Step 2: Use the underlying email and the password *entered by the user* for Firebase authentication
      // This is now correct because `pass` has been validated against ADMIN_PASSWORD_CHECK
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL_FOR_FIREBASE, pass);
      toast({
        title: 'Login bem-sucedido!',
        description: 'Redirecionando para o painel de controle.',
      });
      router.push('/admin/dashboard');
    } catch (error: any) {
        let description = "As credenciais de administrador internas estão incorretas. Contate o suporte.";
        // This handles cases where the password in Firebase for admin@embarcacargas.com
        // does not match ADMIN_PASSWORD_CHECK.
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            description = "As credenciais de administrador internas estão incorretas. Contate o suporte.";
        }
        setError(description);
        toast({
            variant: "destructive",
            title: "Erro de Autenticação no Firebase",
            description: description,
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="space-y-2 text-center">
          <Logo className="justify-center mb-4" />
          <CardTitle className="text-2xl">Acesso Administrativo</CardTitle>
          <CardDescription>
            Use suas credenciais de administrador para entrar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erro de Login</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="username">Usuário</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Seu usuário"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
