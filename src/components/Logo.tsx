
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLogoUrl } from '@/hooks/useLogoUrl';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const { logoUrl, isLoading } = useLogoUrl();
  const defaultTruckerImage = PlaceHolderImages.find(img => img.id === 'hero-banner-trucker');

  return (
    <Link href="/" className={cn("flex items-center gap-3 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="relative p-0 bg-primary rounded-md flex items-center justify-center h-12 w-12 overflow-hidden">
         {isLoading ? (
            <div className="bg-primary h-full w-full"></div>
         ) : logoUrl ? (
           <Image src={logoUrl} alt="Logo" layout="fill" objectFit="cover" />
         ) : defaultTruckerImage ? (
            <Image src={defaultTruckerImage.imageUrl} alt="Default Logo" layout="fill" objectFit="cover" />
         ) : (
            <div className="p-2 bg-primary h-full w-full flex items-center justify-center">
                {/* Fallback SVG in case image fails */}
                <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 8.35V4.5A1.5 1.5 0 0 0 18.5 3H3.5A1.5 1.5 0 0 0 2 4.5V16.5A1.5 1.5 0 0 0 3.5 18H8.5V19.5C8.5 20.3284 9.17157 21 10 21H11.5C12.3284 21 13 20.3284 13 19.5V18H14.5V19.5C14.5 20.3284 15.1716 21 16 21H17.5C18.3284 21 19 20.3284 19 19.5V18H20.5C21.3284 18 22 17.3284 22 16.5V11.5C22 9.87665 21.125 8.61376 20 8.35Z" fill="black"/>
                    <path d="M4 8H11V14H4V8Z" fill="#FEC500"/>
                </svg>
            </div>
         )}
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
