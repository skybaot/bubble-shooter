'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Clock, Check, Plus } from 'lucide-react';
import WatchlistCard from '@/components/watchlist-card';

const watchlistItems = [
  {
    id: 1,
    title: 'One Piece',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    progress: 'Currently watching',
    episodesWatched: 1015,
    totalEpisodes: 1080,
  },
  {
    id: 2,
    title: 'My Hero Academia',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    progress: 'Plan to watch',
    episodesWatched: 0,
    totalEpisodes: 113,
  },
  {
    id: 3,
    title: 'Death Note',
    image: 'https://images.unsplash.com/photo-1612487528505-d2338264c821?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    progress: 'Completed',
    episodesWatched: 37,
    totalEpisodes: 37,
  },
];

export default function WatchlistPage() {
  const [activeTab, setActiveTab] = useState('current');

  return (
    <main className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">My Watchlist</h1>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Anime
          </Button>
        </div>

        <Tabs defaultValue="current" className="space-y-4">
          <TabsList>
            <TabsTrigger value="current" className="gap-2">
              <Play className="w-4 h-4" /> Currently Watching
            </TabsTrigger>
            <TabsTrigger value="planning" className="gap-2">
              <Clock className="w-4 h-4" /> Plan to Watch
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-2">
              <Check className="w-4 h-4" /> Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {watchlistItems
                .filter((item) => item.progress === 'Currently watching')
                .map((anime) => (
                  <WatchlistCard key={anime.id} anime={anime} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="planning">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {watchlistItems
                .filter((item) => item.progress === 'Plan to watch')
                .map((anime) => (
                  <WatchlistCard key={anime.id} anime={anime} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {watchlistItems
                .filter((item) => item.progress === 'Completed')
                .map((anime) => (
                  <WatchlistCard key={anime.id} anime={anime} />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}