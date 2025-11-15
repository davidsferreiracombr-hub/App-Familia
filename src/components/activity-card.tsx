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
import { Heart, Paintbrush, Brain, Users, Move, Utensils, Leaf, ThumbsUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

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
      className="flex flex-col h-full cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 bg-card group"
      onClick={() => onOpen(brincadeira)}
    >
      <CardHeader className="flex-row items-center justify-between p-4 space-y-0">
          <Badge variant="secondary">{brincadeira.category}</Badge>
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-8 w-8 rounded-full"
            onClick={handleFavoriteClick}
          >
            <Heart 
              className={cn(
                "w-5 h-5 text-muted-foreground transition-all group-hover:text-primary", 
                isFavorited && "text-primary fill-primary"
              )} 
            />
          </Button>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg leading-snug">{brincadeira.title}</CardTitle>
      </CardContent>
      <CardFooter className="p-4 mt-4">
        <div className="flex justify-between items-center w-full">
            <span className="text-sm text-muted-foreground">{brincadeira.ageRange}</span>
            <Button variant="link" className="p-0 h-auto text-primary">
                Ver Detalhes
                <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
