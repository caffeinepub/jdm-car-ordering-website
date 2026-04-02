import { useState } from 'react';
import type { ExternalBlob } from '../backend';

interface ImageGalleryProps {
  images: ExternalBlob[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const displayImages = images.length > 0 ? images : [];
  const mainImage = displayImages.length > 0 
    ? displayImages[selectedIndex].getDirectURL() 
    : '/assets/generated/car-placeholder.dim_400x300.png';

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
        <img
          src={mainImage}
          alt="Car"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {displayImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                selectedIndex === index ? 'border-primary' : 'border-transparent hover:border-muted-foreground/50'
              }`}
            >
              <img
                src={image.getDirectURL()}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
