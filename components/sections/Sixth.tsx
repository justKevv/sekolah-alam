import Image from "next/image";
import CustomButton from "../CustomButton";
import Card from "../Card";

export default function Sixth() {
  return (
    <div
      className="relative min-h-[150vh] w-full flex flex-col items-center justify-center z-3"
      data-section="sixth"
      style={{
        top: "-180px",
      }}
    >
      <Image
        src="/g1-5.svg"
        alt="g1-5"
        fill
        className="absolute inset-0 w-full h-full object-cover z-0"
        priority={false}
      />
      <Image
        src="/Vector 38.svg"
        alt="Group 122"
        width={1440 * 1.35}
        height={419}
        className="absolute top-145 transform translate-y-8 md:translate-y-12 z-10"
        priority={false}
      />

      {/* Text overlay: THE / COMMUNITY / paragraph */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 py-24 max-w-3xl transform -translate-y-32 md:-translate-y-48 pointer-events-none">
        <h2 className="font-triplex font-bold uppercase tracking-wide leading-tight">
          <span style={{ fontSize: "70px", lineHeight: 1, display: "block" }}>
            THE
          </span>
          <span
            style={{ fontSize: "149px", lineHeight: 0.9, display: "block" }}
          >
            COMMUNITY
          </span>
        </h2>
        <p className="font-formata mt-6 text-base md:text-xl pointer-events-auto">
          Ruang tumbuh bersama bagi anak, orang tua, guru, dan alam. Setiap
          langkah adalah kolaborasi, setiap kegiatan adalah pengalaman, dan
          setiap interaksi menumbuhkan kepedulian. Kami percaya pendidikan
          sejati lahir dari kebersamaan, dari tangan-tangan yang saling
          menguatkan, hingga terwujud generasi yang berkarakter, peduli, dan
          siap memberi arti.
        </p>
      </div>

      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 transform z-15 pointer-events-auto">
        <CustomButton
          text="Selengkapnya"
          color="var(--color-custom-purple)"
          href="/"
        />
      </div>

      <div className="relative z-20 flex flex-row justify-center items-center gap-8 transform -translate-y-36.5">
        <div style={{ transform: "rotate(7deg) translateY(-35px)" }}>
          <Card src="/card-1.jpg" alt="Card 1" width={1600} height={1063} />
        </div>
        <div style={{ transform: "rotate(5deg) translateY(-10px)" }}>
          <Card src="/card-2.png" alt="Card 2" width={1600} height={1066} />
        </div>
        <div>
          <Card src="/card-3.jpg" alt="Card 3" width={1280} height={728} />
        </div>
        <div style={{ transform: "rotate(-3deg) translateY(-7px)" }}>
          <Card src="/card-4.jpg" alt="Card 4" width={1280} height={720} />
        </div>
        <div style={{ transform: "rotate(-7deg) translateY(-30px)" }}>
          <Card src="/card-5.png" alt="Card 5" width={484} height={381} />
        </div>
      </div>
    </div>
  );
}
