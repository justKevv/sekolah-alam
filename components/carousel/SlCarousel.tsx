"use client";

import { useState } from "react";
import Image from "next/image";

interface SlideData {
  title: string;
  description: string;
  projectName: string;
  icon: string;
  image: string;
  imageClass: string;
}

const slides: SlideData[] = [
  {
    title: "Manage One Self",
    description:
      "Anak dilatih membangun mimpi, mengenal potensi, mengelola emosi, dan membangun kemandirian.",
    projectName: "Young Explorer (YE)",
    icon: "/sl-hand.png",
    image: "/kurikulum/body-saismp-2-1.jpg",
    imageClass: "w-[573px] h-96 object-cover rounded-2xl",
  },
  {
    title: "Manage Others",
    description:
      "Anak belajar memimpin, berkolaborasi, serta mengembangkan keterampilan komunikasi dan riset.",
    projectName: "Presiden Siswa & Young Researcher (YR)",
    icon: "/sl-hand.png",
    image: "/kurikulum/body-saismp-2-2.jpg",
    imageClass: "w-[573px] h-96 object-cover object-[center_77%] rounded-2xl",
  },
  {
    title: "Beneficial Others",
    description:
      "Anak diarahkan untuk membangun empati, memberi manfaat kepada masyarakat dan lingkungan, serta menemukan makna kedewasaan.",
    projectName: "Live In",
    icon: "/sl-hand.png",
    image: "/kurikulum/body-saismp-2-3.jpg",
    imageClass: "w-[573px] h-96 object-cover rounded-2xl",
  },
];

export default function SlCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <div className="self-stretch inline-flex justify-start items-center gap-20">
      <Image
        width={573}
        height={384}
        alt={slide.title}
        className={slide.imageClass}
        src={slide.image}
      />
      <div className="flex-1 self-stretch inline-flex flex-col justify-between items-start">
        <div className="self-stretch flex flex-col justify-start items-start gap-6">
          <Image
            width={500}
            height={500}
            alt={slide.title}
            className="w-24 h-28"
            src={slide.icon}
          />
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch flex flex-col justify-start items-start gap-4">
              <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">
                {slide.title}
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                {slide.description}
              </div>
            </div>
            <div className="size- p-2 bg-white rounded-sm shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-neutral-200 inline-flex justify-start items-start gap-4">
              <div className="justify-start text-neutral-600 text-lg font-normal font-formata leading-7">
                {" "}
                👉 Signature Project:
              </div>
              <div className="self-stretch justify-center text-neutral-600 text-lg font-medium font-formata leading-6">
                {slide.projectName}
              </div>
            </div>
          </div>
        </div>
        <div className="size- inline-flex justify-start items-center gap-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="flex items-center justify-center transition-all cursor-pointer hover:opacity-80"
              aria-label={`Go to slide ${index + 1}`}
            >
              <svg
                width={currentSlide === index ? "28" : "14"}
                height={currentSlide === index ? "28" : "14"}
                viewBox={currentSlide === index ? "0 0 28 28" : "0 0 14 14"}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-all"
              >
                <circle
                  cx={currentSlide === index ? "14" : "7"}
                  cy={currentSlide === index ? "14" : "7"}
                  r={currentSlide === index ? "14" : "7"}
                  fill={
                    currentSlide === index
                      ? "var(--Primary-Biru-SAI-Biru-SAI-500, #0A92ED)"
                      : "#A8A8A8"
                  }
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
