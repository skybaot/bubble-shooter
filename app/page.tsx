import { HeroScene } from './components/3d/HeroScene';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
        <HeroScene />
        <h1 className="text-4xl md:text-6xl font-bold mt-8 mb-4">
          Discover Your Next Anime Adventure
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-8">
          Let our AI-powered recommendation system find the perfect anime based on your unique taste
        </p>
        <Link href="/discover">
          <Button size="lg" className="gap-2">
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </section>
    </main>
  );
}