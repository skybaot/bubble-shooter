'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Menu, X, Tv, User } from 'lucide-react';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Tv className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">AnimeNexus</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/discover" className="text-foreground/80 hover:text-foreground">
              Discover
            </Link>
            <Link href="/trending" className="text-foreground/80 hover:text-foreground">
              Trending
            </Link>
            <Link href="/genres" className="text-foreground/80 hover:text-foreground">
              Genres
            </Link>
            <Link href="/watchlist" className="text-foreground/80 hover:text-foreground">
              Watchlist
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <Link href="/auth">
              <Button variant="outline" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/discover"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              Discover
            </Link>
            <Link
              href="/trending"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              Trending
            </Link>
            <Link
              href="/genres"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              Genres
            </Link>
            <Link
              href="/watchlist"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              Watchlist
            </Link>
            <Link
              href="/auth"
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              Login / Register
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full justify-start"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="ml-2">Toggle theme</span>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}