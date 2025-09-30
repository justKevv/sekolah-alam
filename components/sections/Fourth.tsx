import Image from "next/image";

export default function Fourth() {
    return (
        <div
            className="relative flex min-h-screen w-full items-center justify-center multitone-noise"
            data-section="fourth"
        >
            <div className="absolute inset-0" aria-hidden="true">
                <div
                    className="h-full w-full"
                    style={{
                        background: "linear-gradient(180deg, #559031 -34.1%, #BECC62 111.94%)",
                    }}
                />
            </div>

            <div className="absolute -top-30 left-30 z-30 pointer-events-none select-none" aria-hidden="true">
                <Image
                    src="/path589.svg"
                    alt="Decorative accent"
                    width={617*1.5}
                    height={226}
                    priority={false}
                    className="ml-6"
                />
            </div>

            <div className="absolute top-0 right-0 z-30 pointer-events-none select-none" aria-hidden="true">
                <Image
                    src="/Subtract.svg"
                    alt="Decorative accent"
                    width={638*1.35}
                    height={87}
                    priority={false}
                />
            </div>

            <div className="relative z-10 px-6 py-24 text-white">
                <h2 className="font-triplex-bold text-5xl md:text-7xl">Section Four</h2>
                <p className="mt-6 max-w-2xl font-formata text-xl md:text-2xl">
                    Placeholder content for the fourth section. Replace this with the actual copy or component as soon as its ready.
                </p>
            </div>
        </div>
    );
}