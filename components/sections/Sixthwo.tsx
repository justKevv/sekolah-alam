import Image from "next/image";

export default function Sixthwo() {
    return (
        <div
            className="relative min-h-[65vh] w-full flex -z-0 flex-col items-center justify-center -mt-6 md:-mt-14 lg:-mt-20"
            data-section="sixthwo"
            style={{
                top: "-120px"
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

            <div className="relative flex flex-col md:flex-row items-center md:items-start justify-between gap-y-8 md:gap-y-0 md:gap-x-0 z-20 w-full max-w-7xl px-6 md:px-0 -mt-2 md:-mt-6 lg:-mt-8">
                <Image
                    src="/Group 156.png"
                    alt="Group 156"
                    width={1944 / 4}
                    height={1644 / 4}
                    className="w-full h-auto max-w-[380px] sm:max-w-[320px] md:max-w-none lg:max-w-none md:w-[40%] lg:w-[38%] md:self-start md:-ml-20 lg:-ml-32"
                    priority={false}
                />
                <Image
                    src="/Group 157.png"
                    alt="Group 157"
                    width={2120 / 4}
                    height={1080 / 4}
                    className="w-full h-auto max-w-[380px] sm:max-w-[320px] md:max-w-none lg:max-w-none md:w-[40%] lg:w-[38%] md:self-end md:ml-auto md:-mr-20 lg:-mr-32 md:mt-24 lg:mt-40"
                    priority={false}
                />
            </div>
        </div>
    );
}
