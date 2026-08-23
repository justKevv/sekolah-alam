"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type GalleryImage = {
  url: string;
  alt?: string;
};

type GalleryCarouselProps = {
  images: GalleryImage[];
};

export default function GalleryCarousel({ images }: GalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeThumbnail = useRef<HTMLButtonElement>(null);
  const activeImage = images[activeIndex];

  useEffect(() => {
    activeThumbnail.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <div className="w-full pt-6 relative flex flex-col justify-center items-center gap-6">
      <div className="w-full relative">
        <Image
          width={972}
          height={484}
          alt={activeImage.alt || "Guru yang menginspirasi"}
          className="w-full h-auto max-h-[644px] rounded-2xl object-cover"
          src={activeImage.url}
        />

      </div>

      <div className="w-full relative">
        <div className="w-full flex gap-4 sm:gap-6 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={image.url}
              ref={index === activeIndex ? activeThumbnail : undefined}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`shrink-0 basis-[calc((100%-48px)/4)] sm:basis-[calc((100%-72px)/4)] rounded-2xl overflow-hidden ${
                index === activeIndex ? "ring-4 ring-inset ring-custom-jingga-SAI-500" : ""
              }`}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === activeIndex}
            >
              <Image
                width={1920}
                height={1440}
                alt={image.alt || "Guru yang menginspirasi"}
                className="w-full h-40 sm:h-44 rounded-2xl object-cover"
                src={image.url}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Previous image"
          className="size-8 absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-3xl inline-flex justify-center items-center hover:bg-black/60 transition-colors"
        >
          <span className="text-2xl leading-none">‹</span>    
        </button>

        <button
          type="button"
          onClick={showNext}
          aria-label="Next image"
          className="size-8 absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-3xl inline-flex justify-center items-center hover:bg-black/60 transition-colors"
        >
          <span className="text-2xl leading-none">›</span>
        </button>
      </div>
    </div>
  );
}
