"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SplashPage() {
  const router = useRouter();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const redirectTimer = setTimeout(() => {
      setExiting(true);
    }, 9000); // Start exit animation 1s before redirect

    const pushTimer = setTimeout(() => {
      router.push('/home');
    }, 10000); // 10 seconds total delay

    return () => {
      clearTimeout(redirectTimer);
      clearTimeout(pushTimer);
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-primary">
      <div className={cn("text-center transition-opacity duration-1000", exiting ? "animate-fade-out" : "animate-fade-in")}>
        <Users className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-5xl font-bold font-headline tracking-tight">
          Momentos em Família
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Carregando diversão e aprendizado...
        </p>
      </div>
    </div>
  );
}
