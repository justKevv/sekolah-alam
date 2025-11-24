import Image from "next/image";
import CustomButton from "../CustomButton";
import Card from "../Card";

export default function Sixth() {
  return (
    <div
      className="relative w-full z-3"
      data-section="sixth"
      style={{
        top: "-180px",
        minHeight: "150vh",
      }}
    >
      <Image
        src="/g1-5.svg"
        alt="g1-5"
        fill
        className="absolute inset-0 w-full h-full object-cover z-0"
        priority={false}
      />

      {/* Main flex column container - gap spacing is now visible and adjustable */}
      <div className="relative z-20 w-full flex flex-col items-center justify-start gap-6 pt-100 px-4">
        {/* Text Overlay - THE / COMMUNITY / paragraph */}
        <div className="flex flex-col items-center justify-center text-center max-w-3xl pointer-events-none">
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
            setiap interaksi menumbuhkan kepedulian. Sekolah Alam Indonesia percaya pendidikan
            sejati lahir dari kebersamaan, dari tangan-tangan yang saling
            menguatkan, hingga terwujud generasi yang berkarakter, peduli, dan
            siap memberi arti.
          </p>
        </div>

        {/* Button - automatically spaced with gap */}
        <div className="pointer-events-auto z-15">
          <CustomButton
            text="Selengkapnya"
            color="var(--color-custom-purple)"
            href="/collaborations/lokus-sai"
          />
        </div>

        {/* SVG Parent Container with Cards */}
        <div className="w-full flex justify-center -mt-32">
          <div
            className="relative w-full"
            style={{ aspectRatio: "1440 / 419" }}
          >
            {/* SVG Background */}
            <Image
              src="/Vector 38.svg"
              alt="Group 122"
              fill
              className="w-full h-full scale-150 -mt-50"
              priority={false}
            />

            {/* Cards overlaid on SVG */}
            <div
              className="absolute left-0 right-0 flex flex-row justify-center items-center gap-8 pointer-events-auto"
              style={{
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <div style={{ transform: "rotate(7deg) translateY(-35px)" }}>
                <Card
                  src="/card-1.jpg"
                  alt="Card 1"
                  width={1600}
                  height={1063}
                />
              </div>
              <div style={{ transform: "rotate(5deg) translateY(-10px)" }}>
                <Card
                  src="/card-2.png"
                  alt="Card 2"
                  width={1600}
                  height={1066}
                />
              </div>
              <div>
                <Card
                  src="/card-3.jpg"
                  alt="Card 3"
                  width={1280}
                  height={728}
                />
              </div>
              <div style={{ transform: "rotate(-3deg) translateY(-7px)" }}>
                <Card
                  src="/card-4.jpg"
                  alt="Card 4"
                  width={1280}
                  height={720}
                />
              </div>
              <div style={{ transform: "rotate(-7deg) translateY(-30px)" }}>
                <Card src="/card-5.png" alt="Card 5" width={484} height={381} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
