import Image from "next/image";
import Footer from "@/components/footer/Footer";

export default function Sixthwo() {
  return (
    <div
      className="relative min-h-[65vh] w-full flex -z-0 flex-col items-center justify-center -mt-6 md:-mt-14 lg:-mt-20"
      data-section="sixthwo"
      style={{
        top: "-120px",
      }}
    >
      <Image
        src="/Group 135.svg"
        alt="Group 135"
        width={1440 * 1.35}
        height={854}
        className="absolute left-0 z-10"
        priority={false}
      />

      <Footer />
    </div>
  );
}
