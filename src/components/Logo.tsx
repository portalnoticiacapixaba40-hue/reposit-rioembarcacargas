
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
                <path d="M5 5V35H32.1133C31.4239 30.2933 27.6835 26.5 22.951 26.5C18.2184 26.5 14.478 30.2933 13.7887 35H5Z" fill="black"/>
                <path d="M35 5V23.5H13V10C13 7.23858 15.2386 5 18 5H35Z" fill="black"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M10 10H8V15H10V10ZM8 20H10V25H8V20Z" fill="hsl(var(--primary))"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M22.951 27.5C27.0931 27.5 30.451 30.8579 30.451 35H15.451C15.451 30.8579 18.8089 27.5 22.951 27.5Z" fill="hsl(var(--primary))"/>
            </svg>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
