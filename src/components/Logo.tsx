import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} prefetch={false}>
      <div className="bg-primary rounded-md p-1.5 flex items-center justify-center">
          <Image 
            src="https://storage.googleapis.com/develeap-prod.appspot.com/64b5d259-88c9-4b68-b39f-26b607000d02.png" 
            alt="EMBARCA CARGAS Logo"
            width={120}
            height={40}
            className="object-contain"
            />
      </div>
    </Link>
  );
}
