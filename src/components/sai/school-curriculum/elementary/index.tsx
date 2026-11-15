import PageHeaderCurriculum from "#/components/sai/PageHeaderCurriculum";

export default function ElementaryCurriculum() {
	return (
		<>
			<PageHeaderCurriculum
				backgroundColor="bg-custom-hijau-SAI-450"
				decorationColor="custom-hijau-SAI-600"
				children2={
					<>
						<img
							width={500}
							height={500}
							className="absolute w-38 h-auto -bottom-10 right-1/6 -rotate-0"
							src={"/magnifying_glass.png"}
							alt="backpack"
						/>
						<img
							width={500}
							height={500}
							className="absolute w-40 h-auto top-1/4 -right-10 -rotate-18"
							src={"/hat.png"}
							alt="backpack"
						/>
					</>
				}
			>
				<div className="w-[637.31px] h-[585.86px] relative">
					<img
						width={1024}
						height={1024}
						alt="Header 1"
						className="w-80 h-96 object-cover left-[52.43%] top-0 absolute origin-top-left rotate-[9.88deg] rounded-2xl border-[12px] border-white"
						src="/kurikulum/header-saisd-2.jpg"
					/>
					<img
						width={1024}
						height={1024}
						alt="Header 2"
						className="w-80 h-96 left-0 object-cover top-[27.65%] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
						src="/kurikulum/header-saisd-1.png"
					/>
					<div
						data-svg-wrapper
						className="left-[50.79%] top-[60.93%] absolute"
					>
						<img height={233} width={233} src="/sd.svg" alt="character" />
					</div>
				</div>
				<div className="w-[748px] inline-flex flex-col justify-end items-start z-10 gap-6 ml-auto mr-20">
					<div className="self-stretch flex flex-col justify-start items-start gap-2">
						<div className="self-stretch justify-start text-white text-8xl font-bold font-triplex leading-[114.84px]">
							Kurikulum SAI SD
						</div>
						<div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
							Belajar Cara Belajar
						</div>
					</div>
					<div className="self-stretch p-6 bg-white rounded-2xl outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
						<div className="flex-1 justify-start">
							<span className="text-orange-950 text-base font-normal font-formata leading-6">
								Jenjang Sekolah Dasar (SD) di Sekolah Alam Indonesia adalah
							</span>
							<span className="text-orange-950 text-base font-medium font-formata leading-5">
								{" "}
								fase membangun fondasi belajar seumur hidup
							</span>
							<span className="text-orange-950 text-base font-normal font-formata leading-6">
								. Tujuan utamanya adalah agar anak mampu{" "}
							</span>
							<span className="text-orange-950 text-base font-medium font-formata leading-5">
								belajar cara belajar
							</span>
							<span className="text-orange-950 text-base font-normal font-formata leading-6">
								—sebuah kemampuan dasar yang akan menjadi bekal utama mereka
								menghadapi berbagai tantangan di masa depan. Proses belajar di
								SAI bukan sekadar menyerap informasi, tapi tentang mengenali
								diri, membangun semangat belajar, dan mengambil tanggung jawab
								atas pembelajaran itu sendiri.
							</span>
						</div>
					</div>
				</div>
			</PageHeaderCurriculum>

			<div className="max-w-360 mx-auto px-56 py-16 inline-flex flex-col justify-start items-start gap-6">
				<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
					Struktur Perkembangan Pembelajaran SAI SD
				</div>
				<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
					Untuk mencapai tujuan "belajar cara belajar", kurikulum SAI SD
					dirancang dalam tiga fase pembelajaran yang progresif:
				</div>
			</div>

			<div className="max-w-360 mx-auto px-30 py-10 flex flex-col items-center gap-14 relative">
				<div className="self-stretch inline-flex justify-start items-start gap-14">
					<div className="relative shrink-0">
						<img
							width={1024}
							height={1024}
							alt="3902873"
							className="w-[637px] h-[478px] object-cover object-[center_75%] rounded-2xl"
							src="/kurikulum/body-saisd-1.jpg"
						/>
						<div className="absolute right-[-12%] top-[-3%] rotate-10 size-[46px] bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
							<div className="text-custom-hijau-SAI-900 text-[23px] font-medium font-formata leading-[1.16]">
								1
							</div>
						</div>
					</div>
					<div className="flex-1 p-6 bg-[#EEEEEE] rounded-2xl inline-flex flex-col justify-start items-start gap-8">
						<div className="self-stretch flex flex-col justify-start items-start gap-6">
							<div className="self-stretch justify-start text-[#515151] text-[23px] font-medium font-formata leading-[1.16]">
								Belajar Dasar-dasar Belajar (SD 1–2)
							</div>
							<div className="self-stretch justify-start">
								<span className="text-[#515151] text-base font-normal font-formata leading-[1.48]">
									Di fase awal ini, anak dikenalkan pada dunia belajar sebagai
									pengalaman yang menyenangkan, bermakna, dan relevan dengan
									kehidupan sehari-hari. Anak dibantu untuk:
									<br />
								</span>
								<ul className="text-[#515151] text-base font-normal font-formata leading-[1.48] list-disc pl-5">
									<li>
										Mengenal rutinitas belajar dan cara berinteraksi di
										lingkungan sosial
									</li>
									<li>
										Membangun rasa ingin tahu dan kegembiraan dalam
										mengeksplorasi hal baru
									</li>
									<li>Memahami hubungan antara pengalaman dan makna</li>
								</ul>
							</div>
						</div>
						<div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
							<div className="self-stretch justify-start text-white text-[19px] font-medium font-formata leading-[1.16]">
								Metode Utama
							</div>
							<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-[1.48] list-disc pl-5">
								<li>Pembelajaran tematik integratif</li>
								<li>Outing dan observasi</li>
								<li>Proyek-proyek sederhana</li>
								<li>
									Permainan edukatif yang membangun logika, emosi, dan sosial
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-30 py-10 flex flex-col items-center gap-14 relative">
				<div className="self-stretch inline-flex justify-start items-start gap-14">
					<div className="relative shrink-0">
						<div className="w-[690px] p-6 bg-[#EEEEEE] rounded-2xl inline-flex flex-col justify-start items-start gap-8">
							<div className="self-stretch flex flex-col justify-start items-start gap-6">
								<div className="self-stretch justify-start text-[#515151] text-[23px] font-medium font-formata leading-[1.16]">
									Membangun Tradisi Belajar (SD 3–4)
								</div>
								<div className="self-stretch justify-start">
									<span className="text-[#515151] text-base font-normal font-formata leading-[1.48]">
										Di fase ini, anak mulai mengembangkan kebiasaan belajar yang
										lebih dalam dan terstruktur. Mereka mulai:
										<br />
									</span>
									<ul className="text-[#515151] text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>
											Mampu menyusun rencana sederhana untuk belajar dan bekerja
											kelompok
										</li>
										<li>
											Mengembangkan keterampilan bertanya, berpikir kritis, dan
											refleksi
										</li>
										<li>
											Menyadari hubungan antara ilmu yang dipelajari dan realitas
											sekitarnya
										</li>
									</ul>
								</div>
							</div>
							<div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
								<div className="self-stretch flex flex-col justify-start items-start gap-4">
									<div className="self-stretch justify-start text-white text-[19px] font-medium font-formata leading-[1.16]">
										Program Unggulan
									</div>
									<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>
											<span className="font-medium">Journey SD 3:</span>{" "}
											petualangan tematik bermalam, mengeksplorasi tema
											pembelajaran secara nyata
										</li>
										<li>
											<span className="font-medium">Discovery SD 4:</span>{" "}
											perjalanan eksploratif untuk bertemu langsung dengan sumber
											pengetahuan (alam, tokoh, komunitas)
										</li>
									</ul>
								</div>
								<div className="self-stretch flex flex-col justify-start items-start gap-4">
									<div className="self-stretch justify-start text-white text-[19px] font-medium font-formata leading-[1.16]">
										Strategi Pembelajaran
									</div>
									<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>Project-Based Learning lintas mata pelajaran</li>
										<li>Kolaborasi kelompok kecil</li>
										<li>Refleksi pasca pengalaman</li>
									</ul>
								</div>
							</div>
						</div>
						<div className="absolute -right-[27px] -top-3.5 size-[46px] bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
							<div className="text-custom-hijau-SAI-900 text-[23px] font-medium font-formata leading-[1.16]">
								2
							</div>
						</div>
					</div>
					<img
						width={4096}
						height={2736}
						alt="body2"
						className="w-[454px] h-[543px] object-cover rounded-2xl"
						src="/kurikulum/body-saisd-2.jpg"
					/>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-30 py-10 flex flex-col items-center gap-14 relative">
				<div className="self-stretch inline-flex justify-start items-start gap-14">
					<img
						width={3456}
						height={1944}
						alt="body3"
						className="w-96 self-stretch object-cover rounded-2xl"
						src="/kurikulum/body-saisd-3.jpg"
					/>
					<div className="relative shrink-0">
						<div className="w-[760px] p-6 bg-[#EEEEEE] rounded-2xl inline-flex flex-col justify-start items-start gap-8">
							<div className="self-stretch flex flex-col justify-start items-start gap-6">
								<div className="self-stretch justify-start text-[#515151] text-[23px] font-medium font-formata leading-[1.16]">
									Membangun Kemandirian Belajar (SD 5–6)
								</div>
								<div className="self-stretch justify-start">
									<span className="text-[#515151] text-base font-normal font-formata leading-[1.48]">
										Fase ini menyiapkan anak untuk menjadi pembelajar mandiri yang
										mampu merancang, melaksanakan, dan merefleksikan
										pembelajarannya sendiri. Anak diberi ruang untuk:
										<br />
									</span>
									<ul className="text-[#515151] text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>Memilih minat dan mendalami tema secara lebih dalam</li>
										<li>
											Menyusun dan menjalankan proyek secara mandiri atau
											berkelompok
										</li>
										<li>
											Berlatih menyampaikan gagasan dan hasil pemikirannya kepada
											komunitas
										</li>
									</ul>
								</div>
							</div>
							<div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
								<div className="self-stretch flex flex-col justify-start items-start gap-4">
									<div className="self-stretch justify-start text-white text-[19px] font-medium font-formata leading-[1.16]">
										Program Unggulan
									</div>
									<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>
											<span className="font-medium">Ekspedisi SD 5:</span>{" "}
											perjalanan intensif 5 hari 4 malam ke taman nasional,
											belajar dari ekosistem dan budaya secara langsung
										</li>
										<li>
											<span className="font-medium">Simple Research SD 6:</span>{" "}
											proyek penelitian individu sebagai refleksi 6 tahun belajar
											di SD
										</li>
									</ul>
								</div>
								<div className="self-stretch flex flex-col justify-start items-start gap-4">
									<div className="self-stretch justify-start text-white text-[19px] font-medium font-formata leading-[1.16]">
										Fokus Pendekatan
									</div>
									<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-[1.48] list-disc pl-5">
										<li>Manajemen diri dalam belajar</li>
										<li>Kemampuan presentasi dan komunikasi ide</li>
										<li>Penilaian berbasis portofolio dan proses</li>
									</ul>
								</div>
							</div>
						</div>
						<div className="absolute -left-[23px] -top-3.5 size-[46px] bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
							<div className="text-custom-hijau-SAI-900 text-[23px] font-medium font-formata leading-[1.16]">
								3
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* full-bleed bg */}
			<div className="w-full bg-custom-hijau-SAI-50">
				<div className="max-w-360 mx-auto px-30 py-16 flex justify-center items-center gap-15">
					<div className="w-[574px] inline-flex flex-col justify-start items-start gap-10">
						<div className="self-stretch flex flex-col justify-start items-start gap-6">
							<div className="self-stretch justify-start text-[#515151] text-[28px] font-medium font-formata leading-[1.16]">
								Tiga Ranah Pengembangan Kurikulum SD
							</div>
							<div className="self-stretch justify-start text-[#515151] text-base font-normal font-formata leading-[1.48]">
								Di seluruh fase tersebut, pembelajaran SD SAI mengembangkan tiga
								ranah utama
							</div>
						</div>
						<div className="self-stretch inline-flex justify-start items-stretch gap-6">
							<div className="flex-1 self-stretch p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-[1.16]">
									Ranah Karakter
								</div>
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-[13px] font-normal font-formata leading-[1.16]">
									Menguatkan nilai-nilai seperti jujur, tangguh, peduli, dan
									bertanggung jawab melalui praktik keseharian dan komunitas.
								</div>
							</div>
							<div className="flex-1 self-stretch p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-[1.16]">
									Ranah Kepemimpinan
								</div>
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-[13px] font-normal font-formata leading-[1.16]">
									Memberi kesempatan anak untuk memimpin kelompok, menyelesaikan
									konflik, membuat keputusan, dan tampil sebagai kontributor
									aktif.
								</div>
							</div>
							<div className="flex-1 self-stretch p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-[1.16]">
									Ranah Keterampilan Berpikir
								</div>
								<div className="self-stretch justify-start text-custom-hijau-SAI-900 text-[13px] font-normal font-formata leading-[1.16]">
									Melatih keterampilan berpikir kritis, kreatif, reflektif, dan
									sistematis melalui eksplorasi dan penyelesaian masalah nyata.
								</div>
							</div>
						</div>
					</div>
					<img
						width={684}
						height={415}
						alt="keluarga"
						src={"/kurikulum/body-saisd-3.png"}
						className="w-[566px] h-[347px] object-cover rounded-[22px]"
					/>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
				<div className="self-stretch flex flex-col justify-start items-start gap-6">
					<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
						Penilaian yang Autentik
					</div>
					<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
						Penilaian di SAI tidak hanya berfokus pada angka, melainkan
						mengapresiasi proses belajar dan pertumbuhan anak. Evaluasi
						dilakukan melalui:
						<br />
						<br />
						<ul className="list-disc pl-5">
							<li>Observasi terencana oleh guru</li>
							<li>Portofolio proyek dan catatan proses</li>
							<li>Refleksi siswa</li>
							<li>
								Selebrasi karya bersama komunitas (guru, teman, orang tua)
							</li>
						</ul>
					</div>
				</div>
				<div className="self-stretch inline-flex justify-start items-center gap-6">
					<img
						width={4096}
						height={2731}
						alt="bottom1"
						className="size-96 h-[438px] object-cover rounded-2xl"
						src="/kurikulum/bottom-saisd-1.jpg"
					/>
					<div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
						<img
							width={1616}
							height={1080}
							alt="bottom2"
							className="self-stretch h-72 object-cover rounded-2xl"
							src="/kurikulum/bottom-saisd-2.jpg"
						/>
						<div className="self-stretch inline-flex justify-start items-center gap-6">
							<img
								width={4000}
								height={3000}
								alt="bottom3"
								className="w-72 object-cover h-32 rounded-2xl"
								src="/kurikulum/bottom-saisd-3.jpg"
							/>
							<img
								width={4096}
								height={2731}
								alt="bottom4"
								className="w-44 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-saisd-4.jpg"
							/>
						</div>
					</div>
					<div className="w-72 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4096}
							height={2735}
							alt="bottom5"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saisd-5.jpg"
						/>
						<img
							width={4096}
							height={2731}
							alt="bottom6"
							className="self-stretch object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saisd-6.jpg"
						/>
					</div>
				</div>
			</div>
		</>
	);
}
