import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Photo, Message } from "@shared/schema";

interface SlideshowProps {
  photos?: Photo[];
  messages?: Message[];
}

export function Slideshow({ photos = [], messages = [] }: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentPhoto = photos[currentIndex];
  const currentMessage = messages[currentIndex % messages.length];

  const goToNext = () => {
    if (isTransitioning || photos.length === 0) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
      setIsTransitioning(false);
    }, 800);
  };

  const goToPrevious = () => {
    if (isTransitioning || photos.length === 0) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
      setIsTransitioning(false);
    }, 800);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex || photos.length === 0) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 800);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "Escape") setShowMessage(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isTransitioning, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="min-h-screen bg-[hsl(25,8%,18%)] text-[hsl(40,20%,92%)] flex items-center justify-center p-8">
        <div className="text-center space-y-6 max-w-2xl">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[hsl(30,65%,60%)]" data-testid="text-empty-title">
            Happy Birthday, Dad!
          </h1>
          <Card className="bg-[hsl(230,22%,10%)] border-[hsl(230,20%,14%)] p-8">
            <p className="text-xl text-[hsl(40,20%,92%)] mb-4" data-testid="text-empty-message">
              The birthday celebration is ready, but no photos have been uploaded yet.
            </p>
            <p className="text-muted-foreground" data-testid="text-empty-hint">
              Visit the <a href="/admin" className="text-primary underline hover:no-underline" data-testid="link-admin">admin panel</a> to add photos and messages.
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(25,8%,18%)] text-[hsl(40,20%,92%)]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(25,8%,18%)] border-b border-[hsl(25,8%,25%)] backdrop-blur-sm bg-opacity-95">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-semibold text-[hsl(30,65%,60%)]" data-testid="text-slideshow-title">
              Happy Birthday, Dad!
            </h1>
            <p className="text-sm text-[hsl(40,15%,65%)]" data-testid="text-slideshow-date">
              October 19, 2025 • Las Vegas
            </p>
          </div>
          {messages.length > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMessage(!showMessage)}
                className="text-[hsl(40,20%,92%)]"
                data-testid="button-toggle-message"
              >
                {showMessage ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="pt-20 pb-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="relative aspect-video bg-[hsl(230,22%,10%)] rounded-md overflow-hidden mb-6">
            <img
              src={currentPhoto.url}
              alt={currentPhoto.caption || `Photo ${currentIndex + 1}`}
              className={`w-full h-full object-cover transition-opacity duration-800 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
              data-testid={`img-photo-${currentIndex}`}
            />

            {photos.length > 1 && (
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToPrevious}
                  className="bg-[hsl(25,8%,18%)] bg-opacity-70 hover:bg-opacity-90 text-[hsl(40,20%,92%)] backdrop-blur-sm"
                  disabled={isTransitioning}
                  data-testid="button-previous-photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToNext}
                  className="bg-[hsl(25,8%,18%)] bg-opacity-70 hover:bg-opacity-90 text-[hsl(40,20%,92%)] backdrop-blur-sm"
                  disabled={isTransitioning}
                  data-testid="button-next-photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>
            )}

            <div className="absolute bottom-4 left-0 right-0 flex justify-center">
              <div className="bg-[hsl(25,8%,18%)] bg-opacity-70 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-sm text-[hsl(40,20%,92%)]" data-testid="text-photo-counter">
                  {currentIndex + 1} of {photos.length}
                </p>
              </div>
            </div>
          </div>

          {photos.length > 1 && (
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  onClick={() => goToSlide(index)}
                  className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${
                    index === currentIndex
                      ? "border-[hsl(30,65%,60%)] scale-105"
                      : "border-[hsl(25,8%,25%)] opacity-60 hover:opacity-100"
                  }`}
                  disabled={isTransitioning}
                  data-testid={`button-thumbnail-${index}`}
                >
                  <img
                    src={photo.url}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {showMessage && currentMessage && (
            <Card className="bg-[hsl(230,22%,10%)] border-[hsl(230,20%,14%)] p-6 md:p-8 animate-slide-up" data-testid="card-message-display">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[hsl(30,65%,60%)]" data-testid="text-message-title">
                  Birthday Wishes
                </h3>
                <blockquote className="text-lg md:text-xl text-[hsl(40,20%,92%)] font-serif italic leading-relaxed" data-testid="text-message-content">
                  "{currentMessage.text}"
                </blockquote>
                <p className="text-right text-[hsl(40,15%,65%)] font-serif" data-testid="text-message-author">
                  — {currentMessage.author}
                </p>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
