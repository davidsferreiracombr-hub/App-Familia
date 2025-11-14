"use client";

import { useState, useEffect } from "react";
import type { Brincadeira } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Heart, Printer } from "lucide-react";

interface ActivityModalProps {
  activity: Brincadeira | null;
  onClose: () => void;
}

export function ActivityModal({ activity, onClose }: ActivityModalProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Reset favorite state when a new activity is opened
    if (activity) {
      setIsFavorited(false);
    }
  }, [activity]);

  if (!activity) {
    return null;
  }

  const handleFavoriteClick = () => {
    setIsFavorited(!isFavorited);
    toast({
      title: !isFavorited ? "Adicionado aos favoritos!" : "Removido dos favoritos",
      description: activity.title,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={!!activity} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
        <div className="printable-content overflow-y-auto p-1 pr-4">
          <DialogHeader className="pr-10">
            <DialogTitle className="text-3xl font-headline">{activity.title}</DialogTitle>
            <DialogDescription className="flex items-center flex-wrap gap-2 pt-2">
              <Badge variant="secondary">{activity.category}</Badge>
              <Badge variant="secondary">{activity.ageRange}</Badge>
              <Badge variant="secondary">{activity.durationMinutes} min</Badge>
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Materiais Necessários</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {activity.materials.map((material, index) => (
                  <li key={index}>{material}</li>
                ))}
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="text-lg font-semibold mb-3">Como Brincar</h3>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                {activity.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
            {activity.tips && (
              <>
                <Separator />
                <div>
                  <h3 className="text-lg font-semibold mb-3">Dica</h3>
                  <p className="text-muted-foreground italic">"{activity.tips}"</p>
                </div>
              </>
            )}
          </div>
        </div>

        <DialogFooter className="mt-auto pt-4 border-t no-print">
          <Button variant={isFavorited ? "default" : "outline"} onClick={handleFavoriteClick}>
            <Heart className={`mr-2 h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
            {isFavorited ? "Favoritado" : "Favoritar"}
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Imprimir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
