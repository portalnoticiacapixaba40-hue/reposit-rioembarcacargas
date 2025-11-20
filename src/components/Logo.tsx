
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
  const [isLoading, setIsLoading] = useState(true);
  const firebaseApp = useFirebaseApp();

  useEffect(() => {
    if (!firebaseApp) return;

    const fetchLogoUrl = async () => {
        setIsLoading(true);
        try {
          const storage = getStorage(firebaseApp);
          const logoRef = ref(storage, 'site/logo');
          const url = await getDownloadURL(logoRef);
          setLogoUrl(url);
        } catch (error) {
          // Logo not found, use default icon
          setLogoUrl(null);
        } finally {
            setIsLoading(false);
        }
    };

    fetchLogoUrl();
  }, [firebaseApp]);

  return (
    <Link href="/" className={cn("flex items-center gap-3 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="relative p-0 bg-primary rounded-md flex items-center justify-center h-12 w-12 overflow-hidden">
         {isLoading ? (
            <div className="bg-primary h-full w-full"></div>
         ) : logoUrl ? (
           <Image src={logoUrl} alt="Logo" layout="fill" objectFit="cover" />
         ) : (
            <div className="p-2 bg-primary h-full w-full flex items-center justify-center">
                <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_805_2)">
                        <path d="M25 8H8V29H13.7594C14.4937 30.0453 15 31.4283 15 33C15 35.7614 12.7614 38 10 38C7.23858 38 5 35.7614 5 33C5 31.4283 5.50632 30.0453 6.24058 29H6V7C6 6.44772 6.44772 6 7 6H25C25.5523 6 26 6.44772 26 7V19H34C34.5523 19 35 19.4477 35 20V28C35 28.5523 34.5523 29 34 29H31.7594C32.4937 30.0453 33 31.4283 33 33C33 35.7614 30.7614 38 28 38C25.2386 38 23 35.7614 23 33C23 31.4283 23.5063 30.0453 24.2406 29H25V8Z" fill="black"/>
                        <path d="M14 9V29" stroke="#FEC500" strokeWidth="1.5"/>
                        <path d="M25 20H27V29H25V20Z" fill="#FEC500"/>
                        <path d="M21.5 12C21.5 11.4477 21.0523 11 20.5 11H16C15.4477 11 15 11.4477 15 12V16C15 16.5523 15.4477 17 16 17H20.5C21.0523 17 21.5 16.5523 21.5 16V12Z" fill="#FEC500"/>
                        <path d="M11 10H10V11H11V10Z" fill="black"/>
                        <path d="M10 10V11H11V10H10ZM10 10H9V11H10V10Z" fill="#FEC500"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M10 21L7 21L7 24L10 21Z" fill="black"/>
                    </g>
                    <defs>
                        <clipPath id="clip0_805_2">
                            <rect width="40" height="40" rx="6" fill="white"/>
                        </clipPath>
                    </defs>
                </svg>
            </div>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
