import SiteLink from "#/components/sai/SiteLink";
import type { SocialSettings } from "#/lib/sanity/socialSettings";
import * as m from "#/paraglide/messages";

type FooterProps = {
	settings: SocialSettings;
};

export default function Footer({ settings }: FooterProps) {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full bg-[#04262A] mx-auto text-white px-6 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-24 font-formata relative z-20">
			<div className="max-w-360 p-10 mx-auto">
				{/* Main Links Grid */}
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 items-start text-sm leading-6">
					{/* Column 1 */}
					<div className="flex flex-col gap-8">
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">About</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink href="/about" className="hover:underline">
										{m.footer_visi_misi()}
									</SiteLink>
								</li>
								<li>
									<SiteLink href="/about" className="hover:underline">
										Values
									</SiteLink>
								</li>
								<li>
									<SiteLink href="/about" className="hover:underline">
										Journey
									</SiteLink>
								</li>
								<li>
									<SiteLink href="/about" className="hover:underline">
										Leaders
									</SiteLink>
								</li>
							</ul>
						</div>
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">Insight</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										{m.nav_berita()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										{m.nav_artikel()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										{m.nav_opini()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										Blog
									</SiteLink>
								</li>
							</ul>
						</div>
					</div>

					{/* Column 2 */}
					<div className="flex flex-col gap-8">
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">
								Impactful Action
							</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/impactful-actions/program"
										className="hover:underline"
									>
										{m.footer_program_pembelajaran()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/impactful-actions/kegiatan"
										className="hover:underline"
									>
										{m.footer_kegiatan_komunitas()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/impactful-actions/karya"
										className="hover:underline"
									>
										{m.footer_karya()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="https://www.wakafsai.org/"
										target="_blank"
										className="hover:underline"
									>
										{m.footer_wakaf()}
									</SiteLink>
								</li>
							</ul>
						</div>
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">
								Belief & Thinking
							</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/belief-&-thinking/fundamental-concept"
										className="hover:underline"
									>
										{m.footer_konsep_pendidikan()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/belief-&-thinking/school-curriculum"
										className="hover:underline"
									>
										{m.footer_kurikulum_sekolah()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/belief-&-thinking/fundamental-concept"
										className="hover:underline"
									>
										{m.footer_manajemen_sekolah()}
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/belief-&-thinking/quality-standard"
										className="hover:underline"
									>
										{m.footer_standar_kualitas()}
									</SiteLink>
								</li>
							</ul>
						</div>
					</div>

					{/* Column 3: School of Life (Long List) */}
					<div className="flex flex-col gap-4">
						<h3 className="text-base font-bold text-white">School of Life</h3>
						<ul className="flex flex-col gap-3 font-normal opacity-80">
							<li>
								<SiteLink
									href="/school-of-life/psb"
									className="hover:underline"
								>
									{m.footer_penerimaan_siswa_baru()}
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Cipedak
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Meruyung
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Cibinong
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Studio Alam
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Sukabumi
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Rangkas Bitung
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Palembang
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Bengkulu
								</SiteLink>
							</li>
							<li>
								<SiteLink
									href="/school-of-life/sekolah"
									className="hover:underline"
								>
									Uni SAI Pekanbaru
								</SiteLink>
							</li>
						</ul>
					</div>

					{/* Column 4 */}
					<div className="flex flex-col gap-8">
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">Solution</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										Research Center
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										SAI Edu Academy
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										SAI Creative
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										SAI Green School
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/insight-&-solution/inspirasi"
										className="hover:underline"
									>
										SAI Conservation
									</SiteLink>
								</li>
							</ul>
						</div>
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">Collaboration</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/collaborations/lokus-sai"
										className="hover:underline"
									>
										Lokus SAI
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/collaborations/sahabat-sai"
										className="hover:underline"
									>
										Sahabat SAI
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/collaborations/alumni"
										className="hover:underline"
									>
										Alumni
									</SiteLink>
								</li>
							</ul>
						</div>
					</div>

					{/* Column 5 */}
					<div className="flex flex-col gap-8">
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">
								{m.nav_unit_usaha()}
							</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/collaborations/unit-usaha"
										className="hover:underline"
									>
										SAI Mart
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/collaborations/unit-usaha"
										className="hover:underline"
									>
										SAI Healthy Food
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/collaborations/unit-usaha"
										className="hover:underline"
									>
										SAI Support
									</SiteLink>
								</li>
								<li>
									<SiteLink
										href="/collaborations/unit-usaha"
										className="hover:underline"
									>
										SAI Edu Living
									</SiteLink>
								</li>
							</ul>
						</div>
						<div className="flex flex-col gap-4">
							<h3 className="text-base font-bold text-white">
								Let&apos;s Jump
							</h3>
							<ul className="flex flex-col gap-3 font-normal opacity-80">
								<li>
									<SiteLink
										href="/lets-jump/guru-yang-menginspirasi"
										className="hover:underline"
									>
										{m.footer_guru_inspirator()}
									</SiteLink>
								</li>
								{/*<li><SiteLink href="/lets-jump/orang-tua-peduli" className="hover:underline">Orang Tua Peduli</SiteLink></li>
                <li><SiteLink href="/lets-jump/inklusi-pendidikan" className="hover:underline">Inklusi Pendidikan</SiteLink></li>
                <li><SiteLink href="/lets-jump/relawan" className="hover:underline">Kerelawanan</SiteLink></li>*/}
							</ul>
						</div>
					</div>
				</div>

				{/* Bottom Section */}
				<div className="mt-16 pt-8 border-t border-white/10 text-sm leading-6 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-8 md:gap-4">
					{/* Address & Copyright */}
					<div className="flex flex-col gap-2 max-w-sm">
						<div className="opacity-80 whitespace-pre-line">
							{settings.address}
						</div>
						<div className="opacity-60 text-xs">
							© {currentYear} Sekolah Alam Indonesia. All Right Reserved
						</div>
					</div>

					{/* Contact & Socials */}
					<div className="flex flex-col md:items-end gap-4">
						<div className="flex flex-col md:flex-row gap-2 md:gap-6 opacity-80">
							<a
								href={settings.emailUrl}
								className="hover:text-white cursor-pointer hover:underline"
							>
								E: {settings.email}
							</a>
							<a
								href={settings.phoneUrl}
								className="hover:text-white cursor-pointer hover:underline"
							>
								W: +{settings.phone}
							</a>
						</div>

						<div className="flex items-center gap-4">
							<span className="opacity-80">{m.footer_follow()}</span>
							<div className="flex gap-4">
								<a
									href={settings.facebookUrl}
									className="w-6 h-6 relative hover:opacity-80 hover:scale-110 transition-all"
								>
									<span className="sr-only">Facebook</span>
									<svg
										aria-hidden="true"
										id="Facebook_F_24"
										width="100%"
										height="100%"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
										xmlnsXlink="http://www.w3.org/1999/xlink"
									>
										<rect
											width="24"
											height="24"
											stroke="none"
											fill="#000000"
											opacity="0"
										/>
										<g transform="matrix(0.71 0 0 0.71 12 12)">
											<path
												style={{
													stroke: "none",
													strokeWidth: "1",
													strokeDasharray: "none",
													strokeLinecap: "butt",
													strokeDashoffset: "0",
													strokeLinejoin: "miter",
													strokeMiterlimit: "4",
													fill: "rgb(255,255,255)",
													fillRule: "nonzero",
													opacity: "1",
												}}
												transform="translate(-15.5, -16)"
												d="M 19.253906 2 C 15.311906 2 13 4.0821719 13 8.8261719 L 13 13 L 8 13 L 8 18 L 13 18 L 13 30 L 18 30 L 18 18 L 22 18 L 23 13 L 18 13 L 18 9.671875 C 18 7.884875 18.582766 7 20.259766 7 L 23 7 L 23 2.2050781 C 22.526 2.1410781 21.144906 2 19.253906 2 z"
												strokeLinecap="round"
											/>
										</g>
									</svg>
								</a>
								<a
									href={settings.youtubeUrl}
									className="w-6 h-6 relative hover:opacity-80 hover:scale-110 transition-all"
								>
									<span className="sr-only">YouTube</span>
									<svg
										aria-hidden="true"
										width="100%"
										height="100%"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											fill="white"
											d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
										/>
									</svg>
								</a>
								<a
									href={settings.instagramUrl}
									className="w-6 h-6 relative hover:opacity-80 hover:scale-110 transition-all"
								>
									<span className="sr-only">Instagram</span>
									<svg
										aria-hidden="true"
										width="100%"
										height="100%"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											fill="white"
											d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
										/>
									</svg>
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
