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
import { Clock, Users, Tag, ClipboardList } from "lucide-react";

interface ActivityCardProps {
  brincadeira: Brincadeira;
  onOpen: (brincadeira: Brincadeira) => void;
}

export function ActivityCard({ brincadeira, onOpen }: ActivityCardProps) {
  return (
    <Card className="flex flex-col h-full transition-transform transform hover:scale-105 hover:shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{brincadeira.title}</CardTitle>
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
