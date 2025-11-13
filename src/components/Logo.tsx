import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} prefetch={false}>
      <div className="flex items-center justify-center" style={{ width: '150px', height: '40px' }}>
        <svg viewBox="0 0 300 80" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <text 
                x="50%" 
                y="35" 
                dominantBaseline="middle" 
                textAnchor="middle" 
                fontFamily="Inter, sans-serif" 
                fontSize="28" 
                fontWeight="bold" 
                fill="white"
            >
                EMBARCA CARGAS
            </text>
            <path 
                d="M 20 60 Q 150 40 280 60" 
                stroke="#374151" 
                strokeWidth="4" 
                fill="none" 
            />
            <path 
                d="M 25 58 Q 150 38 275 58" 
                stroke="white" 
                strokeWidth="1" 
                strokeDasharray="10 5" 
                fill="none" 
            />
             <path 
                d="M 120 50 Q 150 45 180 50" 
                stroke="#F59E0B"
                strokeWidth="2" 
                fill="none" 
            />
        </svg>
      </div>
    </Link>
  );
}
