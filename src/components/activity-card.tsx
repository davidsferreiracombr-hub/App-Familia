"use client";

import type { Brincadeira } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart, Paintbrush, Brain, Users, Move, Utensils, Leaf, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  brincadeira: Brincadeira;
  onOpen: (brincadeira: Brincadeira) => void;
  isFavorited: boolean;
  toggleFavorite: (id: number) => void;
}

const categoryIcons: { [key: string]: React.ElementType } = {
  "Criatividade": Paintbrush,
  "Aprendizagem": Brain,
  "Imaginação": ThumbsUp,
  "Movimento": Move,
  "Culinária": Utensils,
  "Ao Ar Livre": Leaf,
};

export function ActivityCard({ brincadeira, onOpen, isFavorited, toggleFavorite, ...props }: ActivityCardProps) {

  const Icon = categoryIcons[brincadeira.category] || Users;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent modal from opening
    toggleFavorite(brincadeira.id);
  }

  return (
    <Card 
      {...props} 
      className="flex flex-col h-full text-center items-center p-6 cursor-pointer transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 bg-card"
      onClick={() => onOpen(brincadeira)}
    >
      <CardHeader className="p-0 mb-4 w-full">
        <div 
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 relative transition-colors", 
            isFavorited ? "bg-primary/20" : "bg-secondary/20"
          )}
        >
          <Icon className={cn("w-12 h-12", isFavorited ? "text-primary" : "text-secondary-foreground")} />
           <Button 
            size="icon" 
            variant="ghost" 
            className="absolute -top-1 -right-1 h-8 w-8 rounded-full bg-background"
            onClick={handleFavoriteClick}
          >
            <Heart 
              className={cn(
                "w-5 h-5 text-muted-foreground transition-all", 
                isFavorited && "text-primary fill-primary"
              )} 
            />
          </Button>
        </div>
        <CardTitle className="font-headline text-xl leading-snug">{brincadeira.title}</CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-grow">
        <p className="text-sm text-muted-foreground">{brincadeira.ageRange}</p>
      </CardContent>
      <CardFooter className="p-0 mt-6 w-full">
        <Button variant="outline" className="w-full" onClick={() => onOpen(brincadeira)}>
          Ver Detalhes
        </Button>
      </CardFooter>
    </Card>
  );
}
