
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
                <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M6 7C6 6.44772 6.44772 6 7 6H25C25.5523 6 26 6.44772 26 7V19H34C34.5523 19 35 19.4477 35 20V28C35 28.5523 34.5523 29 34 29H31.7594C32.4937 30.0453 33 31.4283 33 33C33 35.7614 30.7614 38 28 38C25.2386 38 23 35.7614 23 33C23 31.4283 23.5063 30.0453 24.2406 29H13.7594C14.4937 30.0453 15 31.4283 15 33C15 35.7614 12.7614 38 10 38C7.23858 38 5 35.7614 5 33C5 31.4283 5.50632 30.0453 6.24058 29H6V7ZM25 8H8V29H21.84C20.6923 30.0321 20 31.4334 20 33C20 35.2091 21.7909 37 24 37H27C29.2091 37 31 35.2091 31 33C31 31.4334 30.3077 30.0321 29.16 29H27V20C27 19.4477 26.5523 19 26 19H25V8Z" 
                    fill="black"/>
                {/* Window */}
                <rect x="15" y="10" width="9" height="7" fill="black"/>
                {/* Door line */}
                <path d="M14 9V29" stroke="hsl(var(--primary))" strokeWidth="1.5"/>
                {/* Windshield */}
                <rect x="9" y="10" width="4" height="7" fill="black"/>
                {/* Headlight */}
                <path d="M7 21L10 21L7 24L7 21Z" fill="black" />
            </svg>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
