"use client";

import type { Brincadeira } from "@/types";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Heart, Paintbrush, Brain, Users, Move, Utensils, Leaf, ThumbsUp, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  brincadeira: Brincadeira;
  onOpen: (brincadeira: Brincadeira) => void;
}

const categoryStyles: { [key: string]: { icon: React.ElementType, color: string } } = {
  "Criatividade": { icon: Paintbrush, color: "bg-orange-400" },
  "Aprendizagem": { icon: Brain, color: "bg-blue-400" },
  "Imaginação": { icon: PartyPopper, color: "bg-purple-400" },
  "Movimento": { icon: Move, color: "bg-teal-400" },
  "Culinária": { icon: Utensils, color: "bg-pink-400" },
  "Ao Ar Livre": { icon: Leaf, color: "bg-green-400" },
};

export function ActivityCard({ brincadeira, onOpen, ...props }: ActivityCardProps) {

  const style = categoryStyles[brincadeira.category] || { icon: Users, color: "bg-yellow-400" };
  const Icon = style.icon;

  return (
    <Card 
      {...props} 
      className={cn(
        "flex flex-col h-full cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl hover:-translate-y-1.5 rounded-3xl border-0",
        style.color
      )}
      onClick={() => onOpen(brincadeira)}
    >
      <CardContent className="p-6 flex flex-col items-center justify-center text-center flex-grow">
        <div className="mb-4">
          <Icon className="w-16 h-16 text-white/90" strokeWidth={1.5} />
        </div>
        <h3 className="font-headline text-lg font-semibold text-white leading-tight">{brincadeira.title}</h3>
      </CardContent>
    </Card>
  );
}
