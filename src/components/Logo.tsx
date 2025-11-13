import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} prefetch={false}>
      <div className="flex items-center justify-center">
          <Image 
            src="https://storage.googleapis.com/develeap-prod.appspot.com/e351892b-b924-4f05-8854-d3369c973a60.png" 
            alt="EMBARCA CARGAS Logo"
            width={140}
            height={40}
            className="object-contain"
            />
      </div>
    </Link>
  );
}
