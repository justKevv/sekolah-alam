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

            <div className="absolute -top-30 left-30 z-10 pointer-events-none select-none" aria-hidden="true">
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

            {/* Group 96.svg on the left side, vertically centered */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none" aria-hidden="true">
                <Image
                    src="/Group 96.svg"
                    alt="Decorative leaf pattern"
                    width={470}
                    height={698}
                    priority={false}
                />
            </div>

            {/* Group 97.svg on the right side, vertically centered with slight upward offset */}
            <div className="absolute right-0 top-[45%] -translate-y-1/2 z-20 pointer-events-none select-none" aria-hidden="true">
                <Image
                    src="/Group 97.svg"
                    alt="Decorative leaf pattern"
                    width={205}
                    height={408}
                    priority={false}
                />
            </div>

            <div className="absolute top-20 left-1/2 -translate-x-1/2 z-15 flex justify-center items-center w-full pt-20 px-6">
                <p className="text-center max-w-5xl font-formata text-lg md:text-xl leading-relaxed text-white">
                    Perjalanan pendidikan dirangkai secara utuh dan bermakna. Setiap jenjang pendidikan Sekolah Alam Indonesia adalah proses menumbuhkan generasi berkarakter, berdaya, dan siap menorehkan jejak bagi dunia. Mempersiapkan anak bukan hanya untuk hari ini, melainkan untuk masa depan yang penuh tantangan.
                </p>
            </div>
        </div>
    );
}
