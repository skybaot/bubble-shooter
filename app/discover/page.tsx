'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Wand2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
  'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life',
  'Sports', 'Supernatural', 'Thriller'
];

const themes = [
  'School Life', 'Military', 'Space', 'Time Travel',
  'Super Power', 'Vampire', 'Magic', 'Psychological',
  'Cyberpunk', 'Post-Apocalyptic', 'Historical'
];

export default function DiscoverPage() {
  const router = useRouter();
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [preferences, setPreferences] = useState({
    pacing: 50,
    complexity: 50,
    maturity: 50,
  });

  const handleGenreSelect = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else if (selectedGenres.length < 5) {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleThemeSelect = (theme: string) => {
    if (selectedThemes.includes(theme)) {
      setSelectedThemes(selectedThemes.filter(t => t !== theme));
    } else if (selectedThemes.length < 3) {
      setSelectedThemes([...selectedThemes, theme]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/');
  };

  return (
    <main className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Discover Your Perfect Anime</h1>
          <p className="text-lg text-muted-foreground">
            Let us analyze your preferences to find the perfect anime recommendations for you
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Select Your Favorite Genres</h2>
                <p className="text-sm text-muted-foreground mb-4">Choose up to 5 genres</p>
                <ScrollArea className="h-[200px] pr-4">
                  <div className="flex flex-wrap gap-2">
                    {genres.map((genre) => (
                      <Badge
                        key={genre}
                        variant={selectedGenres.includes(genre) ? 'default' : 'outline'}
                        className="cursor-pointer text-sm py-1.5"
                        onClick={() => handleGenreSelect(genre)}
                      >
                        {genre}
                        {selectedGenres.includes(genre) && (
                          <X className="w-3 h-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Select Themes</h2>
                <p className="text-sm text-muted-foreground mb-4">Choose up to 3 themes</p>
                <ScrollArea className="h-[200px] pr-4">
                  <div className="flex flex-wrap gap-2">
                    {themes.map((theme) => (
                      <Badge
                        key={theme}
                        variant={selectedThemes.includes(theme) ? 'default' : 'outline'}
                        className="cursor-pointer text-sm py-1.5"
                        onClick={() => handleThemeSelect(theme)}
                      >
                        {theme}
                        {selectedThemes.includes(theme) && (
                          <X className="w-3 h-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-8">
                <h2 className="text-2xl font-semibold mb-4">Fine-tune Your Preferences</h2>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Story Pacing</span>
                    <span className="text-muted-foreground">
                      {preferences.pacing < 40 ? 'Slower' : preferences.pacing > 60 ? 'Faster' : 'Balanced'}
                    </span>
                  </div>
                  <Slider
                    value={[preferences.pacing]}
                    onValueChange={([value]) => setPreferences({ ...preferences, pacing: value })}
                    max={100}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Plot Complexity</span>
                    <span className="text-muted-foreground">
                      {preferences.complexity < 40 ? 'Simple' : preferences.complexity > 60 ? 'Complex' : 'Moderate'}
                    </span>
                  </div>
                  <Slider
                    value={[preferences.complexity]}
                    onValueChange={([value]) => setPreferences({ ...preferences, complexity: value })}
                    max={100}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Content Maturity</span>
                    <span className="text-muted-foreground">
                      {preferences.maturity < 40 ? 'Family-Friendly' : preferences.maturity > 60 ? 'Mature' : 'Teen'}
                    </span>
                  </div>
                  <Slider
                    value={[preferences.maturity]}
                    onValueChange={([value]) => setPreferences({ ...preferences, maturity: value })}
                    max={100}
                    step={1}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button
                type="submit"
                size="lg"
                className="gap-2"
                disabled={selectedGenres.length === 0}
              >
                <Wand2 className="w-5 h-5" />
                Generate Recommendations
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}