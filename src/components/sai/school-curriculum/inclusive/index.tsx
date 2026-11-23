import PageHeaderCurriculum from "#/components/sai/PageHeaderCurriculum";
import * as m from "#/paraglide/messages";

export default function InclusiveCurriculum() {
	return (
		<>
			<PageHeaderCurriculum
				backgroundColor="bg-custom-pink-SAI"
				decorationColor="custom-pink-SAI-2"
			>
				<div className="w-[812px] inline-flex flex-col justify-start items-start gap-2 z-10">
					<div className="self-stretch justify-start text-[#343142] text-8xl font-bold font-triplex leading-[114.84px]">
						{m.cur_ist_title()}
					</div>
					<div className="self-stretch justify-start text-custom-hijau-SAI-950 text-3xl font-normal font-formata leading-10">
						{m.cur_ist_subtitle()}
					</div>
				</div>
				<img
					width={1024}
					height={1024}
					alt="inclusive"
					className="size-[465.90px] origin-top-left rotate-[5.33deg] rounded-2xl border-[12px] object-cover border-white relative right-0 "
					src="/kurikulum/header-inclusive.jpg"
				/>
			</PageHeaderCurriculum>

			<div className="max-w-360 mx-auto px-28 py-16">
				<div className="flex rounded-2xl overflow-hidden">
					<div className="relative flex-1 min-w-0">
						<img
							width={1024}
							height={724}
							alt="filosofi"
							className="absolute inset-0 size-full object-cover object-[center_37%]"
							src="/kurikulum/body-inclusive-1.jpg"
						/>
					</div>
					<div className="w-[372px] shrink-0 px-7 py-10 bg-[#C72BE3] flex flex-col justify-center items-start gap-6">
						<div className="self-stretch justify-start text-white text-3xl font-bold font-formata leading-9">
							{m.cur_ist_filosofi_title()}
						</div>
						<ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
							<li>{m.cur_ist_filosofi_li1()}</li>
							<li>{m.cur_ist_filosofi_li2()}</li>
						</ul>
					</div>
				</div>
			</div>

			{/* full-bleed bg */}
			<div className="w-full bg-fuchsia-100">
				<div className="max-w-360 mx-auto px-28 py-16 flex justify-center items-center">
					<div className="w-full inline-flex justify-center items-center gap-14">
						<div className="w-[574px] inline-flex flex-col justify-start items-center gap-10">
							<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
								{m.cur_ist_goal_title()}
							</div>
							<div className="self-stretch inline-flex justify-start items-start gap-6">
								<div className="flex-1 self-stretch p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
									<div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
										{m.cur_domain_character()}
									</div>
									<div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
										{m.cur_domain_character_desc()}
									</div>
								</div>
								<div className="flex-1 self-stretch p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
									<div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
										{m.cur_domain_leadership()}
									</div>
									<div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
										{m.cur_domain_leadership_desc()}
									</div>
								</div>
								<div className="flex-1 p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
									<div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
										{m.cur_domain_thinking()}
									</div>
									<div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
										{m.cur_domain_thinking_desc()}
									</div>
								</div>
							</div>
						</div>
						<img
							width={500}
							height={500}
							alt="bocah"
							className="w-[700px] h-auto object-contain -mt-50"
							src="/ist-bocah.png"
						/>
					</div>
				</div>
			</div>

			<div className="w-full">
				<div className="max-w-360 mx-auto h-[632px] pr-28 inline-flex justify-start items-center gap-14 overflow-hidden">
					<img
						width={1024}
						height={1024}
						alt="ist-body"
						className="w-[45vw] h-full block object-cover"
						src="/ist-body.png"
					/>
					<div className="flex-1 py-10 inline-flex flex-col justify-start items-start gap-8">
						<div className="self-stretch flex flex-col justify-start items-start gap-6">
							<h2 className="self-stretch justify-start text-neutral-600 text-3xl font-bold font-formata leading-8">
								{m.cur_ist_principles_title()}
							</h2>
							<ul className="self-stretch list-disc pl-5 flex flex-col justify-start items-start gap-1 text-neutral-700 text-base font-semibold font-serif leading-6">
								<li>{m.cur_ist_principles_li1()}</li>
								<li>{m.cur_ist_principles_li2()}</li>
								<li>{m.cur_ist_principles_li3()}</li>
							</ul>
						</div>
						<div className="self-stretch flex flex-col justify-start items-start gap-6">
							<h2 className="self-stretch justify-start text-neutral-600 text-3xl font-bold font-formata leading-8">
								{m.cur_approach_title()}
							</h2>
							<ul className="self-stretch list-disc pl-5 flex flex-col justify-start items-start gap-1 text-neutral-700 text-base font-semibold font-serif leading-6">
								<li>{m.cur_ist_approach_li1()}</li>
								<li>{m.cur_ist_approach_li2()}</li>
								<li>{m.cur_ist_approach_li3()}</li>
								<li>{m.cur_ist_approach_li4()}</li>
							</ul>
						</div>
					</div>
				</div>
			</div>

			<div className="max-w-360 mx-auto px-28 py-16 flex flex-col justify-start items-start gap-16">
				<div className="self-stretch flex flex-col justify-start items-start gap-6">
					<div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
						{m.cur_quality_title()}
					</div>
					<div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
						{m.cur_ist_quality_body()}
					</div>
				</div>
				<div className="self-stretch inline-flex justify-start items-center gap-6">
					<div className="w-72 inline-flex flex-col justify-start items-start gap-6">
						<img
							width={4096}
							height={2735}
							alt="inclusive1"
							className="self-stretch h-52 rounded-2xl object-cover"
							src="/kurikulum/bottom-inclusive-1.png"
						/>
						<img
							width={4096}
							height={2731}
							alt="inclusive2"
							className="self-stretch h-52 rounded-2xl object-cover"
							src="/kurikulum/bottom-inclusive-2.png"
						/>
					</div>
					<img
						width={4096}
						height={2731}
						alt="inclusive3"
						className="size-96 h-[438px] object-cover rounded-2xl"
						src="/kurikulum/bottom-inclusive-3.jpg"
					/>
					<div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
						<img
							width={1616}
							height={1080}
							alt="inclusive4"
							className="self-stretch h-72 object-cover rounded-2xl"
							src="/kurikulum/bottom-inclusive-4.png"
						/>
						<div className="self-stretch inline-flex justify-start items-center gap-6">
							<img
								width={4000}
								height={3000}
								alt="inclusive5"
								className="w-72 object-cover h-32 rounded-2xl"
								src="/kurikulum/bottom-inclusive-5.png"
							/>
							<img
								width={4096}
								height={2731}
								alt="inclusive6"
								className="w-44 h-32 object-cover rounded-2xl"
								src="/kurikulum/bottom-inclusive-6.png"
							/>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
