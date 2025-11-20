
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useFirebaseApp } from '@/firebase';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import Image from 'next/image';

const CustomTruckIcon = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      stroke="white"
      strokeWidth="20"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
        <path d="M416 320V128H192v192" />
        <path d="M192 224h-16v-32h16m-16-64l-48-32h-32v128h80" />
        <path d="M96 128h32" />
        <path d="M464 320h32v32h-32z" />
        <path d="M144 352a32 32 0 10-64 0 32 32 0 1064 0z" />
        <path d="M256 352a32 32 0 10-64 0 32 32 0 1064 0z" />
        <path d="M368 352a32 32 0 10-64 0 32 32 0 1064 0z" />
        <path d="M480 352a32 32 0 10-64 0 32 32 0 1064 0z" />
        <path d="M160 320H64v0a32 32 0 00-32 32v0a32 32 0 0032 32v0h352" />
    </svg>
);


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
       <div className="p-2 bg-primary rounded-md flex items-center justify-center">
         {logoUrl ? (
           <Image src={logoUrl} alt="Logo" width={32} height={32} className="h-8 w-8" />
         ) : (
           <CustomTruckIcon className="h-8 w-8" />
         )}
       </div>
       <span>EMBARCA<span className="text-primary">CARGAS</span></span>
    </Link>
  );
}
