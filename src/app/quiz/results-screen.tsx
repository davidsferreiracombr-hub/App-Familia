"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Award, Star, Brain, CheckCircle } from 'lucide-react';
import { useMemo } from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

export function ResultsScreen({ score, totalQuestions, onPlayAgain }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  const resultMessage = useMemo(() => {
    if (percentage === 100) {
      return {
        title: "Gabaritou! Mestre do Quiz!",
        description: "Você é imparável! Conhecimento impressionante, todas as respostas na ponta da língua. Quem diria que um gênio estava entre nós?",
        icon: Award,
      };
    }
    if (percentage >= 80) {
      return {
        title: "Quase Perfeito! Você é Brilhante!",
        description: "Um resultado fantástico! Você realmente domina o assunto. Fica a pergunta: quem precisa de enciclopédia quando se tem você por perto?",
        icon: Star,
      };
    }
    if (percentage >= 50) {
      return {
        title: "Mandou Bem! Bom Trabalho!",
        description: "Mais da metade das respostas certas! Você está no caminho certo e mostrou que sabe bastante. Quem sabe na próxima você não gabarita?",
        icon: Brain,
      };
    }
    return {
      title: "Continue Tentando!",
      description: "Toda jornada começa com um passo! Esta foi uma ótima oportunidade de aprender. A próxima rodada será ainda melhor, quem sabe não vira o jogo?",
      icon: CheckCircle,
    };
  }, [percentage]);

  const Icon = resultMessage.icon;

  return (
    <Card className="w-full text-center shadow-2xl bg-card/80 border-secondary/50">
      <CardHeader className="p-6">
        <div className="flex justify-center mb-4">
            <Icon className="w-20 h-20 text-primary animate-pulse" />
        </div>
        <CardTitle className="text-3xl font-headline">{resultMessage.title}</CardTitle>
        <CardDescription className="text-lg pt-2">
            Você acertou <span className="font-bold text-primary text-xl">{score}</span> de <span className="font-bold text-primary text-xl">{totalQuestions}</span> perguntas!
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <p className="text-muted-foreground italic text-base">
            "{resultMessage.description}"
        </p>
      </CardContent>
      <CardFooter className="p-6">
        <Button onClick={onPlayAgain} className="w-full" size="lg">
          Jogar Novamente
        </Button>
      </CardFooter>
    </Card>
  );
}
