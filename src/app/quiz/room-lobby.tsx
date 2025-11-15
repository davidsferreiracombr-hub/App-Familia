'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUser, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, doc, addDoc, getDoc, setDoc, FirestoreError } from 'firebase/firestore';
import type { QuizCategory, QuizRoom } from '@/types';
import { useDoc } from '@/firebase/firestore/use-doc';
import { ArrowLeft, Copy } from 'lucide-react';
import quizData from '@/data/quiz.json';
import { CategorySelection } from './category-selection';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/theme-toggle';

const categories: QuizCategory[] = quizData.categories;

interface RoomLobbyProps {
  onRoomJoined: (room: QuizRoom, playerName: string) => void;
  onStartGame: (category: QuizCategory) => void;
  onBack: () => void;
}

export function RoomLobby({ onRoomJoined, onStartGame, onBack }: RoomLobbyProps) {
  const [roomId, setRoomId] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const roomRef = useMemoFirebase(() => {
    if (!firestore || !activeRoomId) return null;
    return doc(firestore, 'quiz_rooms', activeRoomId);
  }, [firestore, activeRoomId]);
  
  const { data: roomData, error: roomError } = useDoc<QuizRoom>(roomRef);

  useEffect(() => {
    if (roomData && roomData.status === 'playing' && roomData.categoryId) {
        onRoomJoined(roomData, playerName);
    }
  }, [roomData, onRoomJoined, playerName]);
  
  useEffect(() => {
    if(roomError) {
      toast({ title: 'Erro ao carregar a sala.', description: (roomError as FirestoreError).message, variant: 'destructive' });
      setActiveRoomId(null);
    }
  }, [roomError, toast]);


  const handleCreateRoom = async () => {
    if (!user || !playerName.trim()) {
      toast({ title: 'Por favor, insira seu nome.', variant: 'destructive' });
      return;
    }
    setIsCreating(true);
    const roomCollection = collection(firestore, 'quiz_rooms');
    const newRoom: Omit<QuizRoom, 'id'> = {
      name: `${playerName}'s Room`,
      hostId: user.uid,
      players: [user.uid],
      playerNames: { [user.uid]: playerName },
      playerScores: {},
      status: 'waiting',
      questions: [],
      currentQuestionIndex: 0,
    };
    try {
      const docRef = await addDoc(roomCollection, newRoom);
      setActiveRoomId(docRef.id);
      // No need to call onRoomJoined here, the useDoc hook will trigger it
    } catch (error) {
      console.error("Error creating room:", error);
      toast({ title: 'Erro ao criar a sala.', variant: 'destructive' });
    }
    setIsCreating(false);
  };

  const handleJoinRoom = async () => {
    if (!user || !playerName.trim() || !roomId.trim()) {
      toast({ title: 'Preencha o nome e o código da sala.', variant: 'destructive' });
      return;
    }
    const roomToJoinRef = doc(firestore, 'quiz_rooms', roomId);
    try {
      const docSnap = await getDoc(roomToJoinRef);
      if (docSnap.exists()) {
        const room = { ...docSnap.data(), id: docSnap.id } as QuizRoom;
        if (!room.players.includes(user.uid)) {
          await setDoc(roomToJoinRef, {
            players: [...room.players, user.uid],
            playerNames: { ...room.playerNames, [user.uid]: playerName },
            playerScores: { ...room.playerScores, [user.uid]: 0 }
          }, { merge: true });
        }
        setActiveRoomId(roomId);
        // No need to call onRoomJoined here, the useDoc hook will trigger it
      } else {
        toast({ title: 'Sala não encontrada.', variant: 'destructive' });
      }
    } catch (error) {
        toast({ title: 'Erro ao entrar na sala.', variant: 'destructive' });
    }
  };

  const copyRoomId = () => {
    if(activeRoomId) {
        navigator.clipboard.writeText(activeRoomId);
        toast({ title: 'Código da sala copiado!' });
    }
  }

  if (roomData && user) {
    return (
      <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
          <header className="relative flex justify-center items-center my-8 h-10 px-4 w-full">
              <Button variant="ghost" onClick={onBack} className="absolute left-4 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                  Voltar
              </Button>
              <div className="absolute top-8 right-8 flex items-center gap-4">
                    {roomData.hostId === user.uid && (
                        <Button onClick={copyRoomId} variant="outline" className="bg-white/10 text-white hover:bg-white/20 hover:text-white">
                            <Copy className="mr-2 h-4 w-4" />
                            Copiar Código
                        </Button>
                    )}
                    <ThemeToggle />
              </div>
          </header>
        {roomData.status === 'waiting' && (
          <div className="flex-grow w-full flex flex-col items-center justify-center">
            {roomData.hostId === user.uid ? (
              // Host View: Category Selection
              <div className="w-full">
                <div className="text-center mb-8">
                     <h2 className="text-2xl font-semibold mb-4">Jogadores na Sala:</h2>
                     <ul className="flex flex-wrap justify-center gap-4">
                        {roomData.players.map(uid => (
                            <li key={uid} className="bg-white/10 p-3 px-6 rounded-lg text-white font-semibold">
                                {roomData.playerNames[uid]}
                            </li>
                        ))}
                     </ul>
                 </div>
                <CategorySelection categories={categories} onSelectCategory={onStartGame} />
              </div>
            ) : (
              // Player View: Waiting for host
              <div className='text-center'>
                 <h1 className="text-4xl font-bold font-headline mb-4">Aguardando...</h1>
                 <p className="text-gray-400 text-lg">O anfitrião escolherá uma categoria para começar o jogo.</p>
                 <div className="mt-8">
                     <h2 className="text-2xl font-semibold mb-4">Jogadores na Sala</h2>
                     <ul className="space-y-2">
                        {roomData.players.map(uid => (
                            <li key={uid} className="bg-white/10 p-3 rounded-lg text-white font-semibold">
                                {roomData.playerNames[uid]}
                            </li>
                        ))}
                     </ul>
                 </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
       <header className="relative flex justify-center items-center my-8 h-10 px-4 w-full">
            <Button variant="ghost" onClick={onBack} className="absolute left-4 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-5 h-5" />
                Voltar
            </Button>
            <div className="absolute top-8 right-8">
                <ThemeToggle />
            </div>
        </header>

      <div className="w-full space-y-8 flex-grow flex flex-col justify-center">
        <div>
          <h2 className="text-3xl font-bold text-center mb-4">Identifique-se</h2>
          <Input 
            placeholder="Seu nome"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            className="bg-white/10 border-0 text-white text-center text-lg h-12"
          />
        </div>

        <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold">Entrar em uma Sala</h2>
            <div className='flex flex-col sm:flex-row gap-2'>
                 <Input 
                    placeholder="Código da sala"
                    value={roomId}
                    onChange={e => setRoomId(e.target.value)}
                    className="bg-white/10 border-0 text-white text-center text-lg h-12 flex-grow"
                />
                <Button onClick={handleJoinRoom} className="h-12">Entrar</Button>
            </div>
        </div>

        <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative px-4 bg-background text-white/50">OU</div>
        </div>
        
        <Button 
            onClick={handleCreateRoom} 
            variant="outline" 
            className="w-full h-12 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white"
            disabled={isCreating}
        >
            {isCreating ? "Criando..." : "Criar Nova Sala"}
        </Button>
      </div>
    </div>
  );
}
