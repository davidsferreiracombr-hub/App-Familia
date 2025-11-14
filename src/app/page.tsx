"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Users } from 'lucide-react';

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home');
    }, 2500); // 2.5 seconds delay

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-primary">
      <div className="text-center animate-fade-in-out">
        <Users className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-5xl font-bold font-headline tracking-tight">
          Momentos em Família
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Carregando diversão e aprendizado...
        </p>
      </div>
      <style jsx>{`
        @keyframes fade-in-out {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          20%, 80% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        .animate-fade-in-out {
          animation: fade-in-out 2.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
