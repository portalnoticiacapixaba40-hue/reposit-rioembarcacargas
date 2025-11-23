
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const customLogoUrl = 'https://i.ibb.co/k3r01bB/logo-amarelo-1.png';

  return (
    <Link href="/" className={cn("flex items-center gap-3 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="relative p-0 bg-primary rounded-md flex items-center justify-center h-12 w-12 overflow-hidden">
            <Image
                src={customLogoUrl}
                alt="Embarca Cargas Logo"
                fill
                sizes="48px"
                className="object-contain"
                priority
            />
       </div>
       <span className="uppercase font-extrabold tracking-wider">Embarca<span className="text-primary">Cargas</span></span>
    </Link>
  );
}
