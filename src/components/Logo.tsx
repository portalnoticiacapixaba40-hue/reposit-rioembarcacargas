
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const customLogoUrl = 'https://i.ibb.co/TMs3Vndk/Embarca-Cargas-20251124-201156-0000.png';

  return (
    <Link href="/" className={cn("flex items-center", className)} prefetch={false}>
       <div className="relative h-12 w-48">
            <Image
                src={customLogoUrl}
                alt="Embarca Cargas Logo"
                fill
                sizes="(max-width: 768px) 100vw, 200px"
                className="object-contain"
                priority
            />
       </div>
    </Link>
  );
}
