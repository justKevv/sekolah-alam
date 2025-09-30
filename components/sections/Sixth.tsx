import Image from "next/image";

export default function Sixth() {
    return (
        <div
            className="relative min-h-[150vh] w-full flex flex-col items-center justify-center"
            data-section="sixth"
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
                className="absolute top-160 transform z-10"
                priority={false}
            />
            <Image
                src="/Group 122.png"
                alt="Group 122"
                width={5760/4}
                height={1676/4}
                className="absolute top-169 transform z-10"
                priority={false}
            />
        </div>
    );
}