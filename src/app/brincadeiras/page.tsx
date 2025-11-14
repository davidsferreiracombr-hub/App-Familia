"use client";

import { useState, useMemo } from 'react';
import brincadeirasData from '@/data/brincadeiras.json';
import type { Brincadeira } from '@/types';
import { ActivityCard } from '@/components/activity-card';
import { ActivityModal } from '@/components/activity-modal';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const brincadeiras: Brincadeira[] = brincadeirasData;

export default function BrincadeirasPage() {
  const [selectedActivity, setSelectedActivity] = useState<Brincadeira | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAge, setSelectedAge] = useState('All');

  const activities = useMemo(() => {
    return brincadeiras
      .filter(activity => {
        const matchesCategory = selectedCategory === 'All' || activity.category === selectedCategory;
        const matchesAge = selectedAge === 'All' || activity.ageRange === selectedAge;
        const matchesSearch = searchTerm === '' || 
                              activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              activity.materials.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesAge && matchesSearch;
      })
      .slice(0, 100);
  }, [searchTerm, selectedCategory, selectedAge]);

  const categories = useMemo(() => ['All', ...Array.from(new Set(brincadeiras.map(b => b.category)))], []);
  const ageRanges = useMemo(() => ['All', ...Array.from(new Set(brincadeiras.map(b => b.ageRange)))], []);


  const handleOpenModal = (brincadeira: Brincadeira) => {
    setSelectedActivity(brincadeira);
  };

  const handleCloseModal = () => {
    setSelectedActivity(null);
  };

  return (
    <>
      <div className="min-h-screen bg-background text-foreground font-body">
        <div className="container mx-auto px-4 py-8">
          <header className="relative flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
             <Link href="/home" className="absolute left-0 top-0 md:relative flex items-center gap-2 text-primary hover:underline mb-4 md:mb-0">
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </Link>
            <div className="text-center w-full">
              <h1 className="text-4xl font-bold font-headline text-primary">
                Brincadeiras em Família
              </h1>
              <p className="text-muted-foreground mt-1">Atividades para aprender e se divertir</p>
            </div>
            <Badge variant="secondary" className="text-lg py-2 px-4 whitespace-nowrap hidden md:block">
              {brincadeiras.length}+ Atividades
            </Badge>
          </header>

          <div className="mb-8 p-4 bg-card/50 border rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Buscar por nome ou material..." 
                  className="pl-10 bg-background"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Filtrar por categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category === 'All' ? 'Todas as Categorias' : category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
               <Select value={selectedAge} onValueChange={setSelectedAge}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Filtrar por idade" />
                </SelectTrigger>
                <SelectContent>
                  {ageRanges.map(age => (
                    <SelectItem key={age} value={age}>{age === 'All' ? 'Todas as Idades' : age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <main>
            {activities.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {activities.map((b) => (
                  <ActivityCard key={b.id} brincadeira={b} onOpen={handleOpenModal} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">Nenhuma brincadeira encontrada com os filtros selecionados.</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <ActivityModal activity={selectedActivity} onClose={handleCloseModal} />
    </>
  );
}
