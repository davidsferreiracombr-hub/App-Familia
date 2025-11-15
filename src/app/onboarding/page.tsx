"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const onboardingSteps = [
  {
    icon: (
      <svg
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto"
      >
        <path
          d="M17.5 22V10M6.5 22V10M2 10L12 2L22 10"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13Z"
          fill="hsl(var(--dark-primary) / 0.2)"
          stroke="hsl(var(--dark-primary))"
          strokeWidth="1.5"
        />
        <path
          d="M12 13L10.5 17L12 22L13.5 17L12 13Z"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Bem-vindo(a)!",
    description: "Este app foi criado para fortalecer laços familiares com diversão e aprendizado.",
  },
  {
    icon: (
      <svg
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto"
      >
        <path
          d="M10.2222 5.00002L12 2.00002L13.7778 5.00002"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 10.2222L2 12L5 13.7778"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 10.2222L22 12L19 13.7778"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.2222 19L12 22L13.7778 19"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="12"
          r="6"
          fill="hsl(var(--dark-primary) / 0.2)"
          stroke="hsl(var(--dark-primary))"
          strokeWidth="1.5"
        />
        <path
          d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Brincadeiras em Família",
    description: "Explore +100 atividades para todas as idades, da criatividade ao movimento.",
  },
  {
    icon: (
      <svg
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto"
      >
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          fill="hsl(var(--dark-primary) / 0.2)"
          stroke="hsl(var(--dark-primary))"
          strokeWidth="1.5"
        />
        <path
          d="M12 16V12"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 8H12.01"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 16H8"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 16H17"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 19H14"
          stroke="hsl(var(--dark-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Quiz Interativo",
    description: "Desafie seu conhecimento em 12 categorias diferentes e veja quem sabe mais!",
  },
];

export default function OnboardingPage() {
  return (
    <div className={cn(
        "flex flex-col items-center justify-center min-h-screen p-4 md:p-8",
        "quiz-dark bg-background text-foreground"
      )}>
      <div className="w-full max-w-5xl mx-auto text-center">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          {onboardingSteps.map((step, index) => (
            <Card key={index} className="bg-dark-card border-none shadow-xl text-center p-6 flex flex-col items-center rounded-2xl">
              <CardHeader className="p-0">
                <div className="mb-6">{step.icon}</div>
                <h2 className="text-xl md:text-2xl font-bold font-headline text-dark-card-foreground mb-2">
                  {step.title}
                </h2>
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <p className="text-gray-400">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="animate-fade-in-up">
          <Link href="/home" passHref>
            <Button size="lg" className="w-full max-w-sm mx-auto bg-white text-black hover:bg-gray-200">
              Começar a Diversão!
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
