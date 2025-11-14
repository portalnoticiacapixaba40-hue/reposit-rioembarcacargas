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

// This page now functions as a one-time admin account creator.
// If an admin account already exists, it redirects to the login page.
export default function AdminRegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // Wait until firebase services are available
    if (isUserLoading || !auth || !firestore) {
      return;
    }
    
    // If a user is already logged in as admin, redirect to dashboard
    if (user && user.email === ADMIN_EMAIL) {
        router.replace('/admin/dashboard');
        return;
    }

    const createAdminAccount = async () => {
      try {
        // Check if an admin already exists in Firestore
        const usersAdminQuery = query(collection(firestore, 'users'), where('role', '==', 'admin'));
        const adminSnapshot = await getDocs(usersAdminQuery);

        if (!adminSnapshot.empty) {
          // If an admin already exists, just redirect to login.
          router.replace('/admin/login');
          return;
        }

        // If no admin exists, create the auth user
        const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASS);
        const newUser = userCredential.user;

        if (newUser) {
          // Create the user document in Firestore
          const userDocRef = doc(firestore, 'users', newUser.uid);
          const userData = {
            id: newUser.uid,
            name: "Administrador",
            email: newUser.email,
            role: 'admin',
            createdAt: serverTimestamp(),
          };
          setDocumentNonBlocking(userDocRef, userData, { merge: true });
        }
        
        toast({
          title: "Conta de Administrador criada com sucesso!",
          description: "Você será redirecionado para o painel.",
        });
        router.replace('/admin/dashboard');

      } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            // This can happen if the Firestore doc was deleted but the auth user wasn't.
            // We'll just sign in and redirect.
            await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASS);
            router.replace('/admin/dashboard');
        } else {
             toast({
                variant: "destructive",
                title: "Erro ao criar conta de admin",
                description: "Não foi possível criar a conta. Tente novamente.",
            });
            router.replace('/admin/login');
        }
      }
    };
    
    createAdminAccount();

  }, [auth, firestore, isUserLoading, user, router, toast]);

  // Display a loading/redirecting message while the logic runs.
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center gap-2">
         <p className="text-muted-foreground">Configurando conta de administrador...</p>
      </div>
    </div>
  );
}

// Helper function to sign in for the catch block
async function signInWithEmailAndPassword(auth: any, email: string, pass: string) {
    try {
        await auth.signInWithEmailAndPassword(email, pass);
    } catch (e) {
        // Handle potential sign-in errors if necessary, though it should succeed if email-already-in-use was thrown
    }
}
