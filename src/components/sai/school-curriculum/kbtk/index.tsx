import PageHeaderCurriculum from "#/components/sai/PageHeaderCurriculum";

export default function KbtkCurriculum() {
	return (
		<>
			<PageHeaderCurriculum
				backgroundColor="bg-custom-jingga-SAI-400"
				decorationColor="custom-jingga-SAI-500"
				children2={
					<>
						<img
							className="absolute w-[7%] h-auto left-[8%] top-[86.5%] -rotate-20"
							src={"/backpack.png"}
							alt="backpack"
						/>
						<img
							className="absolute w-[9%] h-auto right-[15%] top-[86.8%] rotate-14"
							src={"/book.png"}
							alt="book"
						/>
						<img
							className="absolute w-[9%] h-auto right-[15%] top-[30.8%] rotate-0"
							src={"/pencil.png"}
							alt="pencil"
						/>
					</>
				}
			>
				<div className="w-[670px] inline-flex flex-col justify-start items-start z-10 ml-20 gap-10">
 					<div className="self-stretch flex flex-col justify-start items-start gap-2">
						<div className="self-stretch justify-start whitespace-nowrap text-white text-7xl font-bold font-triplex leading-[114.84px]">
 							Kurikulum SAI KB TK
						</div>
						<div className="self-stretch justify-start whitespace-nowrap text-white text-3xl font-normal font-formata leading-10">
 							Tuntas Motorik dan Siap Belajar
						</div>
 					</div>
 					<div className="w-[588px] p-6 bg-white rounded-2xl outline-2 -outline-offset-2 inline-flex justify-center items-center gap-2.5">
						<div className="flex-1 justify-start">
 							<span className="text-neutral-700 text-base font-normal font-formata leading-6">
								Di Sekolah Alam Indonesia (SAI), masa usia dini dipandang
								sebagai fase emas yang penuh potensi dan rasa ingin tahu. Karena
								itu, pembelajaran di Kelompok Bermain dan Taman Kanak-Kanak
								(KBTK) dirancang untuk merangsang seluruh aspek perkembangan
								anak—fisik, emosi, sosial, dan kognitif—melalui{" "}
 							</span>
 							<span className="text-neutral-700 text-base font-medium font-formata leading-5">
								dunia bermain yang bermakna
 							</span>
 							<span className="text-neutral-700 text-base font-normal font-formata leading-6">
								.<br />
								<br />
 							</span>
 							<span className="text-neutral-700 text-base font-medium font-formata leading-5">
								&quot;Mainku bukan main-main&quot;`
 							</span>
 							<span className="text-neutral-700 text-base font-normal font-formata leading-6">
								: setiap kegiatan bermain adalah ruang belajar, dan setiap
								pengalaman adalah peluang tumbuh.
 							</span>
						</div>
 					</div>
				</div>
				<div className="w-[668.31px] h-[654.86px] right-0 relative mt-100 mr-0">
 					<img
						width={80}
						height={96}
						alt="ki"
						className="size-96 left-[365.14px] object-cover top-[5px] absolute origin-top-left rotate-[9.88deg] rounded-2xl border-[12px] border-white"
						src="/kurikulum/header-saitk-2.jpg"
 					/>
 					<div className="size-64 left-[159px] top-0 absolute bg-custom-jingga-SAI-100 rounded-full" />
 					<img
						width={80}
						height={96}
						alt="8f=dfkjsh"
						className="w-86 h-auto left-0 top-[231px] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
						src="/kurikulum/header-saitk-1.jpg"
 					/>
 					<img
						width={187}
						height={182}
						alt=""
						className="left-[196px] top-[26px] absolute"
						src="/kbtk.svg"
 					/>
				</div>
			</PageHeaderCurriculum>

			{/* full-bleed bg, inner capped at 1440px */}
			<div className="w-full">
				<div className="max-w-[1600px] mx-auto px-28 py-16 flex justify-center items-center gap-10">
					<div className="pr-6 bg-custom-jingga-SAI-500 rounded-2xl flex justify-center items-center gap-10">
						<img
							alt="filosofi"
							width={552}
							height={337}
							className="self-stretch rounded-tl-2xl rounded-bl-2xl"
							src="/filosofi-tk.png"
						/>
						<div className="flex-1 py-10 inline-flex flex-col justify-center items-start gap-6">
							<div className="self-stretch justify-start text-white text-3xl font-medium font-formata leading-8">
								Filosofi Kurikulum SAI KBTK
							</div>
							<div className="self-stretch justify-start">
								<span className="text-white text-base font-normal font-formata leading-6">
									Kurikulum KB SAI TK disusun untuk memfasilitasi perkembangan
									anak secara holistik dan personal, dengan prinsip:
									<br />
									<br />
								</span>
								<ul className="text-white text-base font-normal font-formata leading-6 list-disc pl-6 space-y-2">
									<li>
										Anak adalah individu unik yang belajar melalui interaksi
										langsung dengan lingkungan.
									</li>
									<li>Bermain adalah cara alami anak untuk memahami dunia.</li>
									<li>
										Guru berperan sebagai pengamat aktif dan fasilitator
										pembelajaran, bukan pengisi pengetahuan semata.
									</li>
									<li>
										Lingkungan belajar didesain sebagai ruang yang kaya
										stimulasi dan mendorong eksplorasi bebas namun terarah.
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="w-full">
				<div className="max-w-[1600px] mx-auto px-28 py-16 flex justify-center items-center gap-15">
					<div className="w-full inline-flex flex-col justify-start items-start gap-10">
						<div className="self-stretch h-24 flex flex-col justify-start items-start gap-6">
							<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
								Tujuan Kurikulum SAI KBTK
							</div>
							<div className="self-stretch flex-1 justify-start text-neutral-600 text-base font-normal font-formata leading-6">
								Kurikulum SAI KB TK bertujuan menumbuhkan kesiapan belajar dan
								karakter positif anak sejak dini melalui:
							</div>
						</div>
						<div className="self-stretch inline-flex justify-start items-start gap-6">
							<div className="flex-1 self-stretch p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
									Ranah Karakter
								</div>
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
									Membentuk nilai dasar seperti empati, disiplin, kejujuran, dan
									tanggung jawab dalam situasi keseharian yang konkret.
								</div>
							</div>
							<div className="flex-1 self-stretch p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
									Ranah Kepemimpinan
								</div>
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
									Menumbuhkan keberanian berinisiatif, percaya diri, kemampuan
									berinteraksi sosial, dan mengenal peran dalam kelompok.
								</div>
							</div>
							<div className="flex-1 self-stretch p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
									Ranah Keterampilan Berpikir
								</div>
								<div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
									Merangsang rasa ingin tahu, kemampuan observasi, berpikir
									sebab-akibat, dan pemecahan masalah sederhana melalui
									permainan eksploratif dan aktivitas tematik.
								</div>
							</div>
						</div>
					</div>
					<img width={684} height={415} alt="keluarga" src={"/Group 140.png"} />
				</div>
			</div>

			{/* full-bleed colored bg section */}
			<div className="w-full bg-custom-jingga-SAI-100">
				<div className="max-w-[1600px] mx-auto px-28 py-14 relative flex flex-col justify-center items-center gap-28 overflow-hidden">
					<img
						width={1600}
						height={1700}
						alt="bg-tk"
						className="w-full h-auto top-0 absolute bg-blend-multiply opacity-10"
						src="/bg-tk.png"
					/>
					<div className="w-[486px] h-24 flex flex-col justify-start items-center gap-6">
						<div className="self-stretch text-center justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
							Strategi Pembelajaran
						</div>
						<div className="self-stretch flex-1 text-center justify-start text-custom-jingga-SAI-950 text-base font-normal font-formata leading-6">
							Kegiatan belajar dilakukan secara tematik, integratif, dan
							berbasis pengalaman nyata, dengan pendekatan:
						</div>
					</div>
					<div className="w-[1200px] inline-flex justify-start items-start gap-4">
						<div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 -outline-offset-1 outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
								Play-Based Learning
							</div>
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
								Anak belajar melalui permainan terstruktur maupun bebas. Guru
								melakukan observasi dan intervensi edukatif untuk mengarahkan
								aktivitas bermain menjadi pembelajaran yang bermakna.
							</div>
							<div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
							<img
								width={113}
								height={113}
								alt="circle"
								className="size-28 left-[87px] top-[-67px] absolute rounded-full"
								src="/Ellipse 7.png"
							/>
						</div>
						<div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 -outline-offset-1 outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
								Outing dan Observasi Alam
							</div>
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
								Aktivitas luar ruang seperti menyentuh tanah, melihat kupu-kupu,
								menyiram tanaman, atau menjelajah taman, menjadi sarana utama
								mengenalkan konsep dasar kehidupan dan alam.
							</div>
							<div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
							<img
								width={113}
								height={113}
								alt="circle 2"
								className="size-28 left-[87px] top-[-67px] absolute rounded-full"
								src="/Ellipse 7-1.png"
							/>
						</div>
						<div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 -outline-offset-1 outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
								Proyek Mini (Mini Project)
							</div>
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
								Anak-anak dilibatkan dalam proyek sederhana yang menggabungkan
								seni, sains, bahasa, dan sosial. Misalnya membuat pasar mini,
								membuat makanan sehat, atau mendekorasi ruang kelas.
							</div>
							<div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
							<img
								width={113}
								height={113}
								alt="circle 2"
								className="size-28 left-[87px] top-[-67px] absolute rounded-full"
								src="/Ellipse 7-2.png"
							/>
						</div>
						<div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 -outline-offset-1 outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
								Refleksi dan Cerita
							</div>
							<div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
								Anak diajak menyampaikan pengalaman dan perasaannya melalui
								cerita, gambar, atau ekspresi verbal. Ini menjadi dasar untuk
								melatih kemampuan metakognitif sejak dini.
							</div>
							<div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
							<img
								width={113}
								height={113}
								alt="circle 3"
								className="size-28 left-[87px] top-[-67px] absolute rounded-full"
								src="/Ellipse 7-3.png"
							/>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-[1600px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
				<div className="self-stretch flex flex-col justify-start items-start gap-6">
					<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
						Lingkungan Belajar di SAI KBTK
					</div>
					<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
						Lingkungan belajar di SAI KB TK dirancang sebagai "laboratorium
						kehidupan": ruang kelas terbuka, kebun kecil, dapur anak, pojok
						eksplorasi, serta tempat duduk dari alam yang memberi kebebasan
						sekaligus arah dalam pembelajaran.
						<br />
						<br />
						Setiap sudut berfungsi sebagai rangsangan alami untuk bertanya,
						mencoba, dan membangun makna. Kami mengutamakan keseimbangan antara
						stimulasi otak kiri dan kanan, serta perkembangan motorik kasar dan
						halus, dalam suasana yang hangat, aman, dan penuh cinta.
					</div>
				</div>
				<div className="self-stretch inline-flex justify-center items-center gap-6">
					<div className="w-72 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={3000}
							height={4000}
							alt="tkbawah1"
							className="w-full h-52 object-cover rounded-2xl"
							src="/kurikulum/bottom-saitk-1.jpg"
						/>
						<img
							width={4096}
							height={2731}
							alt="tkbawah2"
							className="w-full object-cover h-52 rounded-2xl"
							src="/kurikulum/bottom-saitk-2.jpg"
						/>
					</div>
					<img
						width={1024}
						height={1024}
						alt="tkbawah3"
						className="w-96 h-[28rem] object-cover rounded-2xl"
						src="/kurikulum/bottom-saitk-3.jpg"
					/>
					<div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
						<img
							width={1024}
							height={1024}
							alt="tkbawah4"
							className="w-full object-cover h-72 rounded-2xl"
							src="/kurikulum/bottom-saitk-6.jpg"
						/>
						<div className="self-stretch inline-flex justify-start items-center gap-6">
							<img
								width={1024}
								height={1024}
								alt="tkbawah5"
								className="w-72 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-saitk-4.jpg"
							/>
							<img
								width={1024}
								height={1024}
								alt="tkbawah6"
								className="w-44 h-32 object-cover object-bottom rounded-2xl"
								src="/kurikulum/bottom-saitk-5.jpg"
							/>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
