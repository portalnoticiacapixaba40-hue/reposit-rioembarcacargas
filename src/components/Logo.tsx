
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const customLogoUrl = 'https://i.ibb.co/DPkNQYp/file-00000000ea7471f5b55b920157eca738-1.png';

  return (
    <Link href="/" className={cn("flex items-center", className)} prefetch={false}>
       <div className="relative h-10 w-48">
            <Image
                src={customLogoUrl}
                alt="Embarca Cargas Logo"
                fill
                sizes="(max-width: 768px) 100vw, 192px"
                className="object-contain"
                priority
            />
       </div>
    </Link>
  );
}
