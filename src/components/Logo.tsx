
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
            <svg 
                width="32" 
                height="32" 
                viewBox="0 0 40 40" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="6" fill="hsl(var(--primary))"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M10 10H8V15H10V10ZM8 20H10V25H8V20Z" fill="hsl(var(--primary))"/>
                <path d="M5 5V35H35V5H5ZM14.5 27C13.6716 27 13 27.6716 13 28.5V31.5C13 32.3284 13.6716 33 14.5 33H17.5C18.3284 33 19 32.3284 19 31.5V28.5C19 27.6716 18.3284 27 17.5 27H14.5ZM23 10H32V22H18C18 15.3726 23 10 23 10Z" fill="black"/>
            </svg>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
