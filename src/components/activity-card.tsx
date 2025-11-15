"use client";

import type { Brincadeira } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, Users, Tag, ClipboardList, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  brincadeira: Brincadeira;
  onOpen: (brincadeira: Brincadeira) => void;
  isFavorited: boolean;
}

export function ActivityCard({ brincadeira, onOpen, isFavorited, ...props }: ActivityCardProps) {
  return (
    <Card {...props} className="flex flex-col h-full transition-transform transform hover:scale-105 hover:shadow-xl">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-xl pr-2">{brincadeira.title}</CardTitle>
          <Heart className={cn("w-6 h-6 text-muted shrink-0 transition-colors", isFavorited && "text-primary fill-primary")} />
        </div>
        <CardDescription className="flex items-center flex-wrap gap-x-4 gap-y-1 pt-1">
          <span className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            {brincadeira.category}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            {brincadeira.ageRange}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-sm text-muted-foreground flex items-start gap-2">
            <ClipboardList className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <span className="font-medium text-foreground">Materiais:</span> {brincadeira.materials.join(', ')}
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center mt-auto pt-4">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          {brincadeira.durationMinutes} min
        </div>
        <Button onClick={() => onOpen(brincadeira)}>Abrir</Button>
      </CardFooter>
    </Card>
  );
}
