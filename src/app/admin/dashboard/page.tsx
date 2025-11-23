
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page just redirects to the default dashboard page.
export default function AdminDashboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin/dashboard/chat-transportadores');
  }, [router]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <p className="text-muted-foreground">Redirecionando...</p>
      </div>
    </div>
  );
}
