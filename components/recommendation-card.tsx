'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Plus } from 'lucide-react';

interface RecommendationCardProps {
  anime: {
    id: number;
    title: string;
    image: string;
    rating: number;
    genres: string[];
    similarity: number;
  };
  index: number;
}

export default function RecommendationCard({ anime, index }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-0">
          <div className="relative">
            <img
              src={anime.image}
              alt={anime.title}
              className="w-full aspect-[2/3] object-cover"
            />
            <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
              {anime.rating}
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background to-transparent p-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg line-clamp-1">{anime.title}</h3>
                <div className="flex flex-wrap gap-1">
                  {anime.genres.map((genre) => (
                    <span
                      key={genre}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {anime.similarity}% Match
              </span>
              <Button size="sm" variant="outline" className="gap-1">
                <Plus className="w-4 h-4" /> Add to List
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}