import { useState } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  width?: number;
  height?: number;
  sizes?: string;
}

export const OptimizedImage = ({
  src,
  alt,
  className,
  loading = 'lazy',
  decoding = 'async',
  width,
  height,
  sizes = '(max-width: 640px) 160px, (max-width: 1024px) 200px, 240px'
}: OptimizedImageProps) => {
  const [hasError, setHasError] = useState(false);

  // Create optimized sources for different formats and sizes
  const createOptimizedSrc = (originalSrc: string) => {
    // For all static files (including lovable-uploads), return as-is
    // Static files don't support query parameter transformations
    return originalSrc;
  };

  // Generate srcSet - disabled for static files as they don't support transformations
  const generateSrcSet = (originalSrc: string) => {
    // Static files don't support size transformations, so we don't generate srcSet
    return undefined;
  };

  const handleError = () => {
    setHasError(true);
  };

  if (hasError) {
    return (
      <div 
        className={cn("flex items-center justify-center bg-muted text-muted-foreground text-sm", className)}
        aria-label="Imagem não disponível"
      >
        Imagem não disponível
      </div>
    );
  }

  const optimizedSrc = createOptimizedSrc(src);
  const srcSet = generateSrcSet(src);

  return (
    <picture>
      {/* WebP optimization disabled for static files */}
      
      <img
        src={optimizedSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        decoding={decoding}
        width={width}
        height={height}
        className={cn(className)}
        onError={handleError}
        style={{
          maxWidth: '100%',
          height: 'auto'
        }}
      />
    </picture>
  );
};