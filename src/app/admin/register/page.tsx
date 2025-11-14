'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDocs, collection, query, where, serverTimestamp } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';

const ADMIN_USER = "15278089717";
const ADMIN_EMAIL = `${ADMIN_USER}@embarcacargas.com`;
const ADMIN_PASS = "gabmar0325";

// This page now functions as a one-time admin account creator script.
// It checks if an admin exists, creates one if not, and then redirects to login.
export default function AdminRegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { isUserLoading } = useUser();

  useEffect(() => {
    // Wait until firebase services are available
    if (isUserLoading || !auth || !firestore) {
      return;
    }

    const setupAdminAccount = async () => {
      try {
        // 1. Check if an admin document already exists in Firestore
        const usersAdminQuery = query(collection(firestore, 'users'), where('role', '==', 'admin'));
        const adminSnapshot = await getDocs(usersAdminQuery);

        if (!adminSnapshot.empty) {
          // If admin doc exists, assume auth user also exists. Redirect to login.
          toast({
            title: "Conta de administrador já existe.",
            description: "Por favor, faça o login.",
          });
          router.replace('/admin/login');
          return;
        }

        // 2. If no admin doc, create the auth user
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASS);
          const newUser = userCredential.user;

          // 3. Create the user document in Firestore
          const userDocRef = doc(firestore, 'users', newUser.uid);
          const userData = {
            id: newUser.uid,
            name: "Administrador",
            email: newUser.email,
            role: 'admin',
            createdAt: serverTimestamp(),
          };
          setDocumentNonBlocking(userDocRef, userData, { merge: true });
          
          toast({
            title: "Conta de Administrador criada!",
            description: "Redirecionando para a página de login.",
          });
        } catch (error: any) {
          if (error.code === 'auth/email-already-in-use') {
            // This case is unlikely if the Firestore check passes, but as a fallback,
            // we inform the user and redirect.
            toast({
                title: "Conta de autenticação já existe.",
                description: "Redirecionando para a página de login.",
            });
          } else {
            throw error; // Rethrow other creation errors
          }
        }
      } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Erro Crítico na Configuração",
            description: "Não foi possível configurar a conta de administrador. " + error.message,
        });
      } finally {
        // 4. Always redirect back to login page after attempting setup.
        router.replace('/admin/login');
      }
    };
    
    setupAdminAccount();

  }, [auth, firestore, isUserLoading, router, toast]);

  // Display a loading message while the script runs.
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center gap-2">
         <p className="text-muted-foreground">Configurando conta de administrador...</p>
      </div>
    </div>
  );
}
