"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';

// URL de uma música de fundo livre de royalties.
const MUSIC_URL = 'https://cdn.pixabay.com/download/audio/2022/11/17/audio_85d539564b.mp3';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // Cria o elemento de áudio apenas no lado do cliente.
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.3; // Define um volume mais baixo
    audioRef.current = audio;

    const playAudio = () => {
        if(audioRef.current) {
            audioRef.current.play().catch(error => {
                // O autoplay pode ser bloqueado pelo navegador.
                // O usuário precisará interagir (clicar no botão) para iniciar.
                console.log("Autoplay bloqueado pelo navegador.");
            });
        }
    }
    
    // Tenta tocar quando o componente monta.
    // A política de autoplay dos navegadores modernos pode impedir isso
    // até que o usuário interaja com a página.
    if (!isMuted) {
       playAudio();
    }

    return () => {
      // Pausa a música quando o componente é desmontado.
      audioRef.current?.pause();
    };
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(error => console.error("Erro ao tocar a música:", error));
        audioRef.current.muted = false;
      } else {
        audioRef.current.muted = true;
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <Button
      onClick={toggleMute}
      variant="ghost"
      size="icon"
      className="fixed bottom-4 left-4 z-50 text-muted-foreground hover:text-primary"
    >
      {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
      <span className="sr-only">Controlar música</span>
    </Button>
  );
}
