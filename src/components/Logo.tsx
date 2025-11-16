
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Truck } from 'lucide-react';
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
    const fetchLogoUrl = async () => {
      if (firebaseApp) {
        try {
          const storage = getStorage(firebaseApp);
          const logoRef = ref(storage, 'site/logo');
          const url = await getDownloadURL(logoRef);
          setLogoUrl(url);
        } catch (error) {
          // Logo not found, use default icon
          setLogoUrl(null);
        }
      }
    };

    fetchLogoUrl();
  }, [firebaseApp]);

  return (
    <Link href="/" className={cn("flex items-center gap-2 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="p-2 bg-primary rounded-md">
         {logoUrl ? (
           <Image src={logoUrl} alt="Logo" width={20} height={20} className="h-5 w-5" />
         ) : (
           <Truck className="h-5 w-5 text-primary-foreground" />
         )}
       </div>
       <span>EMBARCA<span className="text-primary">CARGAS</span></span>
    </Link>
  );
}
