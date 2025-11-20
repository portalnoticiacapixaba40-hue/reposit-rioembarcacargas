
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useFirebaseApp } from '@/firebase';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import Image from 'next/image';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const firebaseApp = useFirebaseApp();

  useEffect(() => {
    if (!firebaseApp) return;

    const fetchLogoUrl = async () => {
        try {
          const storage = getStorage(firebaseApp);
          const logoRef = ref(storage, 'site/logo');
          const url = await getDownloadURL(logoRef);
          setLogoUrl(url);
        } catch (error) {
          // Logo not found, use default icon
          setLogoUrl(null);
        }
    };

    fetchLogoUrl();
  }, [firebaseApp]);

  return (
    <Link href="/" className={cn("flex items-center gap-3 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="p-2 bg-primary rounded-md flex items-center justify-center h-12 w-12">
         {logoUrl ? (
           <Image src={logoUrl} alt="Logo" width={32} height={32} className="h-8 w-8" />
         ) : (
           <span className="text-xl font-black text-primary-foreground">EC</span>
         )}
       </div>
       <span>EMBARCA<span className="text-primary">CARGAS</span></span>
    </Link>
  );
}
