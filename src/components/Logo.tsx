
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
              viewBox="0 0 32 32" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary-foreground"
            >
              <path 
                d="M4 10C4 8.89543 4.89543 8 6 8H17L23 14V24C23 25.1046 22.1046 26 21 26H6C4.89543 26 4 25.1046 4 24V10Z" 
                stroke="currentColor" 
                strokeWidth="2.5"
              />
              <path d="M16 14H22.5" stroke="currentColor" strokeWidth="2.5"/>
            </svg>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
