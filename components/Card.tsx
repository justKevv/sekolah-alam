import Image from "next/image";

interface CardProps {
  src: string;
  alt?: string;
  width: number;
  height: number;
}

export default function Card({
  src,
  alt = "Card image",
  width,
  height,
}: CardProps) {
  return (
    <div
      data-property-1="Frame 46"
      className="w-60 px-2.5 pt-2.5 pb-4 bg-white rounded-3xl shadow-[0px_16px_32px_-8px_rgba(12,12,13,0.40)] inline-flex flex-col justify-start items-start gap-1 hover:outline-4 hover:outline-custom-biru-SAI-400 transition-all duration-300"
    >
      {/*  */}
      <div className="relative w-full flex justify-center">
        <div className="relative overflow-hidden rounded-[20px]">
          <Image
            className="h-44 w-full rounded-[20px] object-cover transition-transform duration-300 hover:scale-110"
            src={src}
            alt={alt}
            width={width}
            height={height}
          />
        </div>
        <div className="w-5 h-9 absolute -top-6 left-1/2 -translate-x-1/2 z-20">
          <div className="w-5 h-9 absolute bg-custom-hijau-SAI-400 rounded-[3px]" />
          <div className="size-2.5 absolute left-[5px] top-[4px] bg-white rounded-full" />
        </div>
      </div>
    </div>
  );
}
