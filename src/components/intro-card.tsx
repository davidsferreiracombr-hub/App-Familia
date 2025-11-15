"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface IntroCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    buttonText: string;
    onButtonClick: () => void;
}

export function IntroCard({ icon: Icon, title, description, buttonText, onButtonClick }: IntroCardProps) {
    return (
        <div className="w-full max-w-sm mx-auto text-center">
            <Card className="bg-card border-none shadow-xl text-center p-8 flex flex-col items-center rounded-2xl">
                <CardHeader className="p-0 flex flex-col items-center">
                    <div className="mb-6 bg-background p-5 rounded-full flex items-center justify-center">
                        <Icon className="w-12 h-12 text-foreground" />
                    </div>
                    <h2 className="text-3xl font-bold font-headline text-card-foreground mb-3">
                        {title}
                    </h2>
                </CardHeader>
                <CardContent className="p-0 flex-grow mb-8">
                    <p className="text-muted-foreground text-lg">
                        {description}
                    </p>
                </CardContent>
                <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={onButtonClick}>
                    {buttonText}
                </Button>
            </Card>
        </div>
    );
}
