import PageHeaderCurriculum from "#/components/sai/PageHeaderCurriculum";

export default function SaiBlessCurriculum() {
	return (
		<>
			<PageHeaderCurriculum
				backgroundColor="bg-custom-merah-SAI"
				decorationColor="custom-merah-SAI-2"
			>
				<div className="w-[812px] inline-flex flex-col justify-start items-start gap-6 z-10 ml-0">
					<div className="self-stretch flex flex-col justify-start items-start gap-2">
						<div className="self-stretch justify-start whitespace-nowrap text-white text-8xl font-bold font-triplex leading-[114.84px]">
							Kurikulum SAI BLESS
						</div>
						<div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
							Guidance to Discover Your Best
						</div>
					</div>
					<div className="self-stretch p-6 bg-white rounded-2xl shadow-[10px_11px_0px_0px_rgba(208,75,77,0.40)] outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
						<div className="flex-1 justify-start text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
							SAI Bless adalah jenjang akhir dari perjalanan belajar di Sekolah
							Alam Indonesia, fase penting di mana remaja dipandu untuk
							menemukan jati dirinya dan menyiapkan langkah nyata menuju masa
							depan. Kurikulum SAI Bless dibangun dari pengalaman lebih dari 11
							tahun dalam membentuk generasi muda yang berkarakter mulia,
							berjiwa kepemimpinan, dan memiliki wawasan bisnis yang relevan
							dengan tantangan abad ke-21.
						</div>
					</div>
				</div>
				<div className="w-[537.45px] h-[579.93px] relative right-0 mr-0">
					<img
						width={1024}
						height={1024}
						alt="header1"
						className="w-80 h-96 left-[20.50px] top-[32.08px] absolute origin-top-left rotate-[-5.94deg] rounded-2xl border-[12px] object-cover border-white"
						src="/kurikulum/header-saibless-1.jpg"
					/>
					<img
						width={1024}
						height={1024}
						alt="header2"
						className="w-72 h-96 left-[252.22px] top-[182.99px] absolute origin-top-left rotate-[9.28deg] rounded-2xl border-[12px] object-cover border-white"
						src="/kurikulum/header-saismp-2.jpg"
					/>
					<img
						width={205}
						height={205}
						src="/kurikulum/sai-bless-decoration.svg"
						alt="SAI BLESS decoration"
						className="w-[205px] h-[205px] left-0 top-[305.99px] absolute"
					/>
				</div>
			</PageHeaderCurriculum>

			<div className="max-w-360 mx-auto px-28 py-16">
				<div className="flex rounded-2xl overflow-hidden">
					<div className="flex-1 px-6 py-10 bg-[#E04D6C] flex flex-col justify-center items-start gap-6">
						<div className="self-stretch justify-start text-white text-3xl font-bold font-formata leading-9">
							Filosofi Kurikulum SAI Bless
						</div>
						<div className="self-stretch justify-start text-white text-base font-normal font-formata leading-6">
							Kami percaya bahwa proses menuju kedewasaan adalah perjalanan dari
							dependent (bergantung), menuju independent (mandiri), hingga
							mencapai interdependent (saling bergantung dan memberi manfaat).
							Karena itu, pembelajaran di SAI Bless menumbuhkan iman, ilmu, dan
							amal secara seimbang: iman sebagai dasar nilai, ilmu sebagai bekal
							berpikir, dan amal sebagai kontribusi nyata bagi masyarakat dan
							lingkungan.
						</div>
					</div>
					<div className="relative flex-1 min-w-0">
						<img
							width={1024}
							height={724}
							alt="filosofi"
							className="absolute inset-0 size-full object-cover"
							src="/filosofi-tk.png"
						/>
					</div>
				</div>
			</div>

			{/* full-bleed bg */}
			<div className="w-full bg-rose-50">
				<div className="max-w-360 mx-auto px-20 py-16 flex justify-start items-start gap-22">
					<div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4000}
							height={3000}
							src={"/kurikulum/body-saibless-1.jpg"}
							alt="saibless"
							className="self-stretch h-90 object-cover rounded-2xl"
						/>
						<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
							Pendekatan Belajar
						</div>
						<div className="self-stretch text-justify justify-start text-neutral-600 text-base font-normal font-formata leading-6">
							Belajar di SAI Bless bukan sekadar aktivitas akademik, tetapi
							sebuah perjalanan personal untuk menemukan potensi terbaik dan
							meraih impian. Setiap siswa—disebut coachee—didampingi oleh
							seorang coach melalui pendekatan individual curriculum dan
							experience-designed learning. Mereka diajak merancang jalur
							belajar sesuai cita-cita, baik untuk melanjutkan pendidikan tinggi
							di universitas terbaik, membangun bisnis, maupun menekuni karya
							sosial.
							<br />
							<br />
							Berbagai sarana mendukung perjalanan ini, seperti Personal
							Branding Canvas, Business Model Canvas, Social Impact Canvas,
							Discovering Me, MBTI dan Talent Mapping, serta personal assessment
							tools lainnya yang membantu siswa memahami diri, merancang
							portofolio, dan menapaki jalur impiannya.
						</div>
					</div>
					<div className="w-96 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4000}
							height={3000}
							src={"/kurikulum/body-saibless-2.jpg"}
							alt="saibless"
							className="self-stretch h-90 object-cover rounded-2xl"
						/>
						<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
							Kebijakan Mutu
						</div>
						<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
							Kebijakan mutu SAI Bless berfokus pada pengembangan siswa sebagai
							individu unik dan berkarakter mulia. Kami menerapkan sistem
							pembelajaran yang fleksibel dan berbasis pengalaman nyata, dengan
							pendampingan holistik, asesmen yang transparan, serta keterlibatan
							komunitas. Dengan cara ini, setiap siswa memiliki kesempatan untuk
							tumbuh, berkembang, dan mewujudkan mimpinya.
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
				<div className="self-stretch flex flex-col justify-start items-start gap-6">
					<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
						Puncak Perjalanan: I-Journey
					</div>
					<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
						Puncak dari seluruh proses ini adalah Individual Journey
						(I-Journey)—perjalanan belajar personal yang dirancang sesuai minat,
						cita-cita, dan tujuan hidup siswa. I-Journey menjadi ruang refleksi
						sekaligus lompatan, agar setiap anak benar-benar mampu menemukan
						versi terbaik dirinya (discover your best) sekaligus berani
						mewujudkan impian besarnya (reach your dream).
					</div>
				</div>
				<div className="self-stretch inline-flex justify-start items-center gap-6">
					<div className="w-72 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4032}
							height={3024}
							alt="bottom1"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saibless-1.jpg"
						/>
						<img
							width={4032}
							height={3024}
							alt="bottom2"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saibless-2.png"
						/>
					</div>
					<div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
						<div className="self-stretch inline-flex justify-start items-center gap-6">
							<img
								width={4032}
								height={3024}
								alt="bottom3"
								className="w-72 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-saibless-3.jpg"
							/>
							<img
								width={3024}
								height={4032}
								alt="bottom4"
								className="w-44 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-saibless-4.jpg"
							/>
						</div>
						<img
							width={4096}
							height={2299}
							alt="bottom5"
							className="self-stretch h-72 object-cover rounded-2xl"
							src="/kurikulum/bottom-saibless-5.jpg"
						/>
					</div>
					<img
						width={3024}
						height={4032}
						alt="bottom6"
						className="w-96 h-[28rem] object-cover rounded-2xl"
						src="/kurikulum/bottom-saibless-6.jpg"
					/>
				</div>
			</div>
		</>
	);
}
