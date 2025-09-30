import Image from "next/image";

export default function Sixthwo() {
    return (
        <div
            className="relative min-h-[65vh] w-full flex flex-col items-center justify-center"
            data-section="sixthwo"
        >
            <Image
                src="/Group 135.svg"
                alt="Group 135"
                width={1440 * 1.35}
                height={854
                    
                }
                className="absolute  left-0 z-10"
                priority={false}
            />
        </div>
    );
}