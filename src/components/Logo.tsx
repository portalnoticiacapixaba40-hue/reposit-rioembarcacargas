
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const customLogoUrl = 'https://i.ibb.co/nGvKXsH/Embarca-Cargas-20251123-215405-0000.png';

  return (
    <Link href="/" className={cn("flex items-center justify-center w-full", className)} prefetch={false}>
       <div className="relative h-24 w-full max-w-[500px]">
            <Image
                src={customLogoUrl}
                alt="Embarca Cargas Logo"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain"
                priority
            />
       </div>
    </Link>
  );
}
