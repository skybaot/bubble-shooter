'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreVertical, Play, Clock, Check } from 'lucide-react';

interface WatchlistCardProps {
  anime: {
    id: number;
    title: string;
    image: string;
    progress: string;
    episodesWatched: number;
    totalEpisodes: number;
  };
}

export default function WatchlistCard({ anime }: WatchlistCardProps) {
  const progressPercentage = (anime.episodesWatched / anime.totalEpisodes) * 100;

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="relative aspect-video">
          <img
            src={anime.image}
            alt={anime.title}
            className="object-cover w-full h-full"
          />
          <div className="absolute top-2 right-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="bg-background/80 backdrop-blur-sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Play className="w-4 h-4 mr-2" /> Currently Watching
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Clock className="w-4 h-4 mr-2" /> Plan to Watch
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Check className="w-4 h-4 mr-2" /> Completed
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <h3 className="font-semibold text-lg">{anime.title}</h3>
            <p className="text-sm text-muted-foreground">
              {anime.episodesWatched} / {anime.totalEpisodes} Episodes
            </p>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}