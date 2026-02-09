'use client';

import { useState } from 'react';
import { ChatImage } from '@/types/chat';

interface ChatImagesProps {
  images: ChatImage[];
}

export function ChatImages({ images }: ChatImagesProps) {
  const [loadErrors, setLoadErrors] = useState<Set<number>>(new Set());

  if (images.length === 0) {
    console.log('⚠️ ChatImages component received empty images array');
    return null;
  }

  console.log('🎨 ChatImages rendering', images.length, 'images');

  const handleImageError = (index: number) => {
    console.error(`❌ Failed to load image ${index}:`, images[index].url);
    setLoadErrors(prev => new Set(prev).add(index));
  };

  const handleImageLoad = (index: number) => {
    console.log(`✅ Successfully loaded image ${index}:`, images[index].url);
  };

  return (
    <div className="mt-4 space-y-3">
      <div className={`grid gap-3 ${images.length === 1 ? 'grid-cols-1' : images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {images.map((image, index) => (
          <div key={`${image.url}-${index}`} className="space-y-2">
            <div className="relative rounded-lg overflow-hidden border-2 border-red-500 bg-white p-2 min-h-[200px] flex items-center justify-center">
              {loadErrors.has(index) ? (
                // Fallback for failed images
                <div className="text-center p-4">
                  <div className="text-3xl mb-2">⚠️</div>
                  <p className="text-xs text-muted-foreground">{image.caption || 'Image unavailable'}</p>
                </div>
              ) : (
                // Use regular img tag for better external URL support
                <img
                  src={image.url}
                  alt={image.alt}
                  onError={() => handleImageError(index)}
                  onLoad={() => handleImageLoad(index)}
                  className="w-full h-auto max-h-[300px] object-contain"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              )}
            </div>
            {image.caption && (
              <p className="text-xs text-center text-muted-foreground font-medium">
                {image.caption}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
