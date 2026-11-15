import PageHeaderCurriculum from "#/components/sai/PageHeaderCurriculum";
import SlCarousel from "#/components/sai/SlCarousel";

export default function SecondaryCurriculum() {
	return (
		<>
			<PageHeaderCurriculum
				backgroundColor="bg-custom-biru-SAI-500"
				decorationColor="custom-biru-SAI-600"
			>
				<div className="w-[814px] inline-flex flex-col left-0 justify-start items-start gap-6 z-10">
					<div className="self-stretch flex flex-col justify-start items-start gap-2">
						<div className="self-stretch justify-start text-white text-8xl font-bold font-triplex leading-[114.84px]">
							Kurikulum SL
						</div>
						<div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
							Mengantarkan Anak Menuju Kedewasaan
						</div>
					</div>
					<div className="self-stretch p-6 bg-white rounded-2xl outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
						<div className="flex-1 justify-start">
							<span className="text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
								Jenjang Sekolah Lanjutan Sekolah Alam Indonesia (SL SAI) setara
								dengan SMP adalah fase transisi penting, di mana anak-anak
								memasuki masa remaja dengan dinamika fisik, emosi, sosial, dan
								spiritual yang semakin kompleks. Kurikulum SAI SMP dirancang
								untuk{" "}
							</span>
							<span className="text-custom-biru-SAI-950 text-base font-medium font-formata leading-5">
								mengantarkan anak menuju kedewasaan
							</span>
							<span className="text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
								, agar mereka tidak hanya cakap secara akademis, tetapi juga
								matang dalam karakter, tangguh dalam menghadapi tantangan, dan
								mampu mengambil peran nyata di lingkungannya.
							</span>
						</div>
					</div>
				</div>
				<div className="w-[600px] h-[680px] relative right-0">
					<img
						width={1024}
						height={1024}
						alt="header1"
						className="w-[355px] h-[447px] left-[17px] top-0 absolute origin-top-left rotate-[-5.94deg] rounded-2xl border-[12px] object-cover border-white"
						src="/kurikulum/header-saismp-1.jpg"
					/>
					<img
						width={1024}
						height={1024}
						alt="header2"
						className="w-[367px] h-[425px] left-[232px] top-[252px] absolute origin-top-left rotate-[9.28deg] rounded-2xl border-[12px] object-cover border-white"
						src="/kurikulum/header-saismp-2.jpg"
					/>
					<div className="size-[222px] left-[34px] top-[409px] absolute bg-custom-biru-SAI-50 rounded-full" />
					<img
						width={128}
						height={132}
						alt="secondary"
						className="w-36 h-auto left-[73px] top-[446px] absolute"
						src="/secondary.svg"
					/>
				</div>
			</PageHeaderCurriculum>

			<div className="max-w-360 mx-auto px-28 py-16">
				<div className="flex rounded-2xl overflow-hidden">
					<div className="w-[388px] shrink-0 p-10 bg-custom-biru-SAI-500 flex flex-col justify-center items-start gap-6">
						<div className="self-stretch justify-start text-white text-3xl font-bold font-formata leading-9">
							Filosofi Kurikulum SMP SAI
						</div>
						<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
							<li>
								Remaja dipandang sebagai pribadi yang sedang mencari jati diri,
								sehingga pendidikan diarahkan untuk memberi ruang eksplorasi,
								refleksi, dan kontribusi nyata.
							</li>
							<li>
								Belajar tidak sekadar menguasai pengetahuan, melainkan melatih
								kemandirian, kepemimpinan, dan tanggung jawab sosial.
							</li>
							<li>
								Guru berperan sebagai mentor dan sahabat belajar yang
								mendampingi proses pencarian arah hidup anak.
							</li>
						</ul>
					</div>
					<img
						width={1024}
						height={724}
						alt="filosofi"
						className="flex-1 min-w-0 self-stretch object-cover object-left"
						src="/kurikulum/body-saismp-1.jpg"
					/>
				</div>
			</div>

			{/* full-bleed bg */}
			<div className="w-full bg-custom-biru-SAI-50">
				<div className="max-w-360 mx-auto px-28 py-16 flex justify-center items-center">
					<div className="w-full inline-flex flex-col justify-start items-start gap-10">
						<div className="w-[690px] justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
							Struktur Perkembangan Pembelajaran SL
						</div>
						<SlCarousel />
					</div>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
				<div className="self-stretch flex flex-col justify-start items-start gap-6">
					<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
						Melalui perjalanan ini, anak tidak hanya tumbuh cerdas secara
						akademik, tetapi juga matang dalam karakter, tangguh menghadapi
						tantangan, dan siap menapaki fase berikutnya sebagai generasi
						pemimpin berkarakter mulia.
					</div>
				</div>
				<div className="self-stretch inline-flex justify-start items-center gap-6">
					<img
						width={4096}
						height={2731}
						alt="bottom1"
						className="size-96 h-[438px] object-cover rounded-2xl"
						src="/kurikulum/bottom-saismp-1.jpg"
					/>
					<div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
						<img
							width={1616}
							height={1080}
							alt="bottom2"
							className="self-stretch h-72 object-cover rounded-2xl"
							src="/kurikulum/bottom-saismp-2.jpg"
						/>
						<div className="self-stretch inline-flex justify-start items-center gap-6">
							<img
								width={4000}
								height={3000}
								alt="bottom3"
								className="w-72 object-cover object-[center_57%] h-32 rounded-2xl"
								src="/kurikulum/bottom-saismp-3.jpg"
							/>
							<img
								width={4096}
								height={2731}
								alt="bottom4"
								className="w-44 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-saismp-4.jpg"
							/>
						</div>
					</div>
					<div className="w-72 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4096}
							height={2735}
							alt="bottom5"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saismp-5.jpg"
						/>
						<img
							width={4096}
							height={2731}
							alt="bottom6"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saismp-6.jpg"
						/>
					</div>
				</div>
			</div>
		</>
	);
}
