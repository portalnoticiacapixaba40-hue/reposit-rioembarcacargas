import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Truck } from 'lucide-react';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-bold text-lg text-foreground", className)} prefetch={false}>
       <div className="p-2 bg-primary rounded-md">
         <Truck className="h-5 w-5 text-primary-foreground" />
       </div>
       <span>EMBARCA<span className="text-primary">CARGAS</span></span>
    </Link>
  );
}
