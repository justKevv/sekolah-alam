import Image from "next/image";

export default function Fifth() {
    return (
        <div
            className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
            data-section="fifth"
        >
            <Image
                src="/Group 78.svg"
                alt="Background layer"
                fill
                className="absolute inset-0 left-20 w-full h-full object-cover z-0"
                priority={false}
            />
            <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none select-none z-20">
                <Image
                    src="/Union.svg"
                    alt="Union accent"
                    width={1200}
                    height={180}
                    className="w-full h-auto"
                    priority={false}
                />
            </div>
            <Image
                src="/Layer 1.svg"
                alt="Layer 1"
                fill
                className="absolute inset-0 w-full h-full z-0 flex justify-center"
                style={{ top: '13rem', scale: '1.48', left: '8rem' }}
                priority={false}
            />
        </div>
    );
}