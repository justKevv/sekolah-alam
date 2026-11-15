import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import { useNavigate } from "@tanstack/react-router";
import svgPaths from "./journey-assets/svg-b6fm7abp05";
import svgPathsExpanded from "./journey-assets/svg-0bu4zpmb1o";
import { imgG10 } from "./journey-assets/svg-gnphy";
import svgPathsKbtk from "./journey-assets/svg-mmd17s2aco";
import svgPathsKbtkExpanded from "./journey-assets/svg-fbfzer1o0b";
import { imgGroup93 } from "./journey-assets/svg-wt6m1";
import svgPathsSd from "./journey-assets/svg-4abpbjfdqf";
import { imgGroup89 } from "./journey-assets/svg-iojmo";
import {
  imgFrame23 as imgSlAvatar,
  imgPath2 as imgSlPath,
  imgGroup94 as imgSlGroup,
} from "./journey-assets/svg-zfdfs";
import {
  imgFrame23 as imgBlessAvatar,
  imgPath2 as imgBlessPath,
  imgGroup92 as imgBlessGroup,
} from "./journey-assets/svg-f9wze";

const DESIGN_WIDTH = 1440;
// The cards are authored in fixed px (exported from Figma at the 1440 design width).
// Rather than rewriting every value, the whole block is zoomed by viewport width / 1440,
// times BASE_ZOOM (the size at exactly 1440px wide). zoom (unlike transform) keeps layout height in sync.
const BASE_ZOOM = 0.75;

function useDesignZoom() {
  const [zoom, setZoom] = useState(BASE_ZOOM);

  useEffect(() => {
    const update = () =>
      setZoom((document.documentElement.clientWidth / DESIGN_WIDTH) * BASE_ZOOM);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return zoom;
}

type StateType = "Default" | "Hover" | "Focused";
type JourneyType = "KBTK" | "SD" | "SL" | "BLESS" | "IST" | null;

const HEADER_JOURNEYS = [
	{
		id: "KBTK",
	label: "SAI KBTK",
	color: "#f76418",
	description: "Membangun fondasi karakter",
	},
	{
		id: "SD",
		label: "SAI SD",
		color: "#52a228",
		description: "Belajar cara belajar",
	},
	{
		id: "SL",
		label: "SAI SL",
		color: "#0a92ed",
		description: "Mengantarkan anak menuju kedewasaan",
	},
	{
		id: "BLESS",
		label: "SAI BLESS",
		color: "#ae1e3d",
		description: "Melayani dan berbagi",
	},
] as const;

function useJourneyCardState(isActive: boolean) {
	const [isHovered, setIsHovered] = useState(false);
	const state: StateType = isActive
		? "Focused"
		: isHovered
			? "Hover"
			: "Default";

	return {
		state,
		onMouseEnter: () => setIsHovered(true),
		onMouseLeave: () => setIsHovered(false),
	};
}

function useCurriculumNavigation(tab: string) {
	const navigate = useNavigate();

	return () => {
		localStorage.setItem("selectedTab", tab);
		void navigate({ to: "/belief-&-thinking/school-curriculum" });
	};
}

function JourneyHeader({ activeJourney }: { activeJourney: JourneyType }) {
  const defaultWidth = 140;
  const focusedWidth = 344;
  const gap = 32;

  // Calculate center position for each journey based on which one is active
  const calculateCenter = (index: number) => {
    let position = 0;
    for (let i = 0; i < index; i++) {
      const width =
				HEADER_JOURNEYS[i].id === activeJourney ? focusedWidth : defaultWidth;
      position += width + gap;
    }
    const currentWidth =
      HEADER_JOURNEYS[index].id === activeJourney ? focusedWidth : defaultWidth;
    return position + currentWidth / 2;
  };

  return (
    <div className="relative h-20 w-full">
      {HEADER_JOURNEYS.map((journey, index) => {
        const isActive = activeJourney === journey.id;
        const centerPos = calculateCenter(index);

        return (
          <div key={journey.id}>
            {/* Journey Step */}
            <div
              className="absolute transition-all duration-700"
              style={{ left: `${centerPos - 70}px` }}
            >
              <div className="content-stretch flex gap-[8px] items-start">
                {/* Number Badge */}
                <div className="bg-white flex items-center justify-center rounded-[25px] shrink-0 size-[34px]">
                  <p
                    className="font-formata font-normal leading-[1.16] not-italic text-[16px]"
                    style={{ color: journey.color }}
                  >
                    {index + 1}
                  </p>
                </div>

                {/* Journey Label and Description */}
                <div className="flex flex-col gap-[4px]">
                  <p
                    className={`font-formata leading-[1.${isActive ? "16" : "4"}] not-italic text-nowrap text-white whitespace-pre transition-all duration-500 ${
                      isActive ? "text-[40px]" : "text-[28px]"
                    }`}
                  >
                    {journey.label}
                  </p>
                  {isActive && (
                    <p className="font-formata leading-[1.48] not-italic text-[16px] text-white w-[162px] animate-in fade-in duration-500">
                      {journey.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function JourneyKbtk({
  isActive,
  onActivate,
}: {
  isActive: boolean;
  onActivate: () => void;
}) {
  const { state, onMouseEnter, onMouseLeave } = useJourneyCardState(isActive);
  const navigateToCurriculum = useCurriculumNavigation("kbtk");

  return (
    <div
      className={`relative rounded-[80px] overflow-hidden transition-colors duration-300 ease-in-out ${
        state === "Focused"
          ? "bg-white w-[344px] h-[500px]"
          : "bg-[#fdd2ab] w-[140px] h-[500px]"
      }`}
    >
      {state === "Focused" ? (
        <div className="flex flex-col items-center justify-start size-full p-4 animate-in fade-in duration-500">
          {/* Avatar */}
          <div className="size-[120px] mt-4">
            <svg
              aria-hidden="true"
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 120 120"
            >
              <g id="Frame 23">
                <g clipPath="url(#clip0_3_2457_kbtk)">
                  <rect
                    fill="var(--fill-0, #FDD2AB)"
                    height="120"
                    rx="60"
                    width="120"
                  />
                  <path
                    d={svgPathsKbtkExpanded.p3348d1e0}
                    fill="var(--fill-0, #FA863D)"
                    id="path1"
                    opacity="0.3"
                  />
                  <g id="Group 92">
                    <path
                      d={svgPathsKbtkExpanded.p2c1be870}
                      fill="var(--fill-0, #FA863D)"
                      id="path3"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p6918a00}
                      fill="var(--fill-0, #F79767)"
                      id="path17"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p21421800}
                      fill="var(--fill-0, #F14A4E)"
                      id="path18"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p1682e500}
                      fill="var(--fill-0, #2C6C4E)"
                      id="Vector 24"
                    />
                    <path
                      d={svgPathsKbtkExpanded.pcfc5880}
                      fill="var(--fill-0, #FA863D)"
                      id="path19"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p2d9b7300}
                      fill="var(--fill-0, #343142)"
                      id="path20"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p4b3d500}
                      fill="var(--fill-0, #F79767)"
                      id="path21"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p65dce80}
                      fill="var(--fill-0, #F79767)"
                      id="path22"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p34777c60}
                      id="path23"
                      stroke="var(--stroke-0, #2C6C4E)"
                      strokeMiterlimit="10"
                      strokeWidth="0.734944"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p82d6d80}
                      fill="var(--fill-0, #F14A4E)"
                      id="path28"
                    />
                    <path
                      d={svgPathsKbtkExpanded.p3d6d6600}
                      fill="var(--fill-0, #F14A4E)"
                      id="path29"
                    />
                    <g id="Group 86">
                      <path
                        d={svgPathsKbtkExpanded.p5c51780}
                        fill="var(--fill-0, #F79767)"
                        id="path31"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p39d9da40}
                        fill="var(--fill-0, #F14A4E)"
                        id="path32"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p1e36ff80}
                        fill="var(--fill-0, #F14A4E)"
                        id="path33"
                      />
                      <path
                        d={svgPathsKbtkExpanded.pf8edf00}
                        fill="var(--fill-0, #F14A4E)"
                        id="path34"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p20ae3380}
                        fill="var(--fill-0, #461B1B)"
                        id="path35"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p3d7b3100}
                        fill="var(--fill-0, #461B1B)"
                        id="path36"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p1fe6f480}
                        fill="var(--fill-0, #461B1B)"
                        id="path37"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p10533800}
                        fill="var(--fill-0, #461B1B)"
                        id="path38"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p7a43100}
                        fill="var(--fill-0, #F14A4E)"
                        id="path45"
                      />
                      <path
                        d={svgPathsKbtkExpanded.pcba1470}
                        fill="var(--fill-0, #F14A4E)"
                        id="path46"
                      />
                      <path
                        d={svgPathsKbtkExpanded.pde74100}
                        fill="var(--fill-0, #461B1B)"
                        id="path47"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p12da7200}
                        fill="var(--fill-0, #461B1B)"
                        id="path48"
                      />
                      <path
                        d={svgPathsKbtkExpanded.p2d3d0400}
                        id="path49"
                        stroke="var(--stroke-0, #461B1B)"
                        strokeMiterlimit="10"
                        strokeWidth="0.340716"
                      />
                      <path
                        d={svgPathsKbtkExpanded.pcce8d00}
                        id="path50"
                        stroke="var(--stroke-0, #461B1B)"
                        strokeMiterlimit="10"
                        strokeWidth="0.340716"
                      />
                    </g>
                  </g>
                </g>
              </g>
              <defs>
                <clipPath id="clip0_3_2457_kbtk">
                  <rect fill="white" height="120" rx="60" width="120" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[10px] items-center mt-4 px-4">
            <p className="font-formata leading-[1.16] not-italic text-[#f76418] text-[23px] text-center">
              SAI KBTK
            </p>
            <p className="font-formata leading-[1.48] not-italic text-[16px] text-black text-center">
              Lingkungan belajar di KB TK SAI dirancang sebagai
              `&quot;`laboratorium kehidupan`&quot;`: ruang kelas terbuka, kebun
              kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam
              yang memberi kebebasan sekaligus arah dalam pembelajaran.
            </p>
            <button
          type="button"
              onClick={() => {
                navigateToCurriculum();
                onActivate();
              }}
              className="bg-[#f76418] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0 hover:bg-[#e55a15] transition-colors mt-2 cursor-pointer"
            >
              <p className="font-formata leading-[1.16] not-italic text-[16px] text-center text-nowrap text-white whitespace-pre">
                Selengkapnya
              </p>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full transition-all duration-300 hover:shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)] cursor-pointer"
          onClick={() => onActivate()}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {/* Background gradient */}
          <div className="absolute left-0 top-1/2 h-[447px] w-[140px] -translate-y-1/2 overflow-clip rounded-[inherit]">
            <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]">
              <svg
              aria-hidden="true"
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 474 352"
              >
                <path d={svgPathsKbtk.p226bbe00} fill="#FA863D" opacity="0.3" />
              </svg>
            </div>

            {/* Illustration */}
            <div
              className={`absolute h-[237.406px] left-[12px] top-[217px] w-[115.687px] transition-transform duration-500 ease-out ${
                state === "Hover" ? "scale-[1.145]" : "scale-100"
              }`}
            >
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgGroup93}
              />
            </div>
          </div>

          {/* Border */}
          <div
            aria-hidden="true"
            className={`absolute border-4 border-[#fa863d] border-solid inset-0 pointer-events-none rounded-[80px] transition-opacity duration-300 ${
              state === "Hover" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      )}
    </div>
  );
}

function JourneySd({
  isActive,
  onActivate,
}: {
  isActive: boolean;
  onActivate: () => void;
}) {
  const { state, onMouseEnter, onMouseLeave } = useJourneyCardState(isActive);
  const navigateToCurriculum = useCurriculumNavigation("elementary");

  return (
    <div
      className={`relative rounded-[80px] overflow-hidden transition-colors duration-300 ease-in-out ${
        state === "Focused"
          ? "bg-white w-[344px] h-[500px]"
          : "bg-[#c3eda9] w-[140px] h-[500px]"
      }`}
    >
      {state === "Focused" ? (
        <div className="flex flex-col items-center justify-start size-full p-4 animate-in fade-in duration-500">
          {/* Avatar */}
          <div className="size-[120px] mt-4">
            <svg
              aria-hidden="true"
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 120 120"
            >
              <g id="Frame 23">
                <g clipPath="url(#clip0_5_7383)">
                  <rect
                    fill="var(--fill-0, #C3EDA9)"
                    height="120"
                    rx="60"
                    width="120"
                  />
                  <path
                    d={svgPathsSd.pa6bc780}
                    fill="var(--fill-0, #7BD04B)"
                    id="path1"
                    opacity="0.3"
                  />
                  <g id="Group 89">
                    <path
                      d={svgPathsSd.pe646f80}
                      fill="var(--fill-0, #EA9DA6)"
                      id="path3"
                    />
                    <path
                      d={svgPathsSd.p2b4ae9e0}
                      fill="var(--fill-0, #343142)"
                      id="path190-0"
                    />
                    <path
                      d={svgPathsSd.p25769500}
                      fill="var(--fill-0, #343142)"
                      id="path191-1"
                    />
                    <path
                      d={svgPathsSd.p389cd700}
                      fill="var(--fill-0, #343142)"
                      id="path193-7"
                    />
                    <path
                      d={svgPathsSd.p306d7d80}
                      fill="var(--fill-0, #CED6D8)"
                      id="path194-6"
                    />
                    <path
                      d={svgPathsSd.p71bc4f0}
                      fill="var(--fill-0, #343142)"
                      id="path195-0"
                    />
                    <path
                      d={svgPathsSd.p2e451200}
                      fill="var(--fill-0, #343142)"
                      id="path197-9"
                    />
                    <path
                      d={svgPathsSd.p2a07a300}
                      fill="var(--fill-0, #343142)"
                      id="path198-5"
                    />
                    <g id="path199-6"></g>
                    <path
                      d={svgPathsSd.p1d4ce00}
                      fill="var(--fill-0, #F79767)"
                      id="path201-8"
                    />
                    <g id="path202-5"></g>
                    <path
                      d={svgPathsSd.p11a6f700}
                      fill="var(--fill-0, #F14A4E)"
                      id="path203-9"
                    />
                    <path
                      d={svgPathsSd.p2c21da80}
                      fill="var(--fill-0, #F79767)"
                      id="path217-4"
                    />
                    <path
                      d={svgPathsSd.pcc05000}
                      fill="var(--fill-0, #CED6D8)"
                      id="path218-6"
                    />
                    <path
                      d={svgPathsSd.p2afed200}
                      fill="var(--fill-0, #F14A4E)"
                      id="path219-4"
                    />
                    <path
                      d={svgPathsSd.p21696500}
                      fill="var(--fill-0, #52A228)"
                      id="path220-6"
                    />
                    <path
                      d={svgPathsSd.p30f27200}
                      fill="var(--fill-0, #52A228)"
                      id="path221-4"
                    />
                    <path
                      d={svgPathsSd.pec25000}
                      fill="var(--fill-0, #CAD2D3)"
                      id="path222-3"
                    />
                    <path
                      d={svgPathsSd.p306adb80}
                      fill="var(--fill-0, #F79767)"
                      id="path224-4"
                    />
                    <g id="path225-0"></g>
                    <g id="path226-0"></g>
                    <path
                      d={svgPathsSd.p15be7b80}
                      fill="var(--fill-0, #F14A4E)"
                      id="path227-9"
                    />
                    <path
                      d={svgPathsSd.pff31900}
                      fill="var(--fill-0, #52A228)"
                      id="path228-3"
                    />
                    <path
                      d={svgPathsSd.p28b77e80}
                      fill="var(--fill-0, #F79767)"
                      id="path6"
                    />
                    <path
                      d={svgPathsSd.p1ec05600}
                      fill="var(--fill-0, #F14A4E)"
                      id="path7"
                    />
                    <path
                      d={svgPathsSd.p346ac700}
                      fill="var(--fill-0, #461B1B)"
                      id="path8"
                    />
                    <path
                      d={svgPathsSd.p1e721000}
                      fill="var(--fill-0, #461B1B)"
                      id="path9"
                    />
                    <path
                      d={svgPathsSd.p3bd75300}
                      fill="var(--fill-0, #461B1B)"
                      id="path10"
                    />
                    <path
                      d={svgPathsSd.p2451700}
                      fill="var(--fill-0, #F14A4E)"
                      id="path11"
                    />
                    <path
                      d={svgPathsSd.pfe9cb00}
                      fill="var(--fill-0, #F14A4E)"
                      id="path12"
                    />
                    <path
                      d={svgPathsSd.p195e9d80}
                      fill="var(--fill-0, #F14A4E)"
                      id="path13"
                    />
                    <path
                      d={svgPathsSd.p1d485500}
                      fill="var(--fill-0, #F14A4E)"
                      id="path14"
                    />
                    <path
                      d={svgPathsSd.p2ebf2440}
                      fill="var(--fill-0, #461B1B)"
                      id="path15"
                    />
                    <path
                      d={svgPathsSd.p13de2000}
                      fill="var(--fill-0, #461B1B)"
                      id="path16"
                    />
                    <path
                      d={svgPathsSd.p2d8c7800}
                      fill="var(--fill-0, #461B1B)"
                      id="path24"
                    />
                    <path
                      d={svgPathsSd.p5187600}
                      fill="var(--fill-0, #461B1B)"
                      id="path25"
                    />
                    <path
                      d={svgPathsSd.p29bc7700}
                      id="path26"
                      stroke="var(--stroke-0, #461B1B)"
                      strokeMiterlimit="10"
                      strokeWidth="0.367472"
                    />
                    <path
                      d={svgPathsSd.p3c53d0a0}
                      id="path27"
                      stroke="var(--stroke-0, #461B1B)"
                      strokeMiterlimit="10"
                      strokeWidth="0.367472"
                    />
                    <path
                      d={svgPathsSd.p261e4600}
                      id="path23"
                      stroke="var(--stroke-0, #6C2C2D)"
                      strokeMiterlimit="10"
                      strokeWidth="0.734944"
                    />
                    <path
                      d={svgPathsSd.p2682c9e0}
                      id="Vector 25"
                      stroke="var(--stroke-0, #6C2C2D)"
                      strokeMiterlimit="10"
                      strokeWidth="0.734944"
                    />
                    <path
                      d={svgPathsSd.p3fca100}
                      id="Vector 26"
                      stroke="var(--stroke-0, #6C2C2D)"
                      strokeMiterlimit="10"
                      strokeWidth="0.734944"
                    />
                  </g>
                </g>
              </g>
              <defs>
                <clipPath id="clip0_5_7383">
                  <rect fill="white" height="120" rx="60" width="120" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[10px] items-center mt-4 px-4">
            <p className="font-formata leading-[1.16] not-italic text-[#52a228] text-[23px] text-center">
              SAI SD
            </p>
            <p className="font-formata leading-[1.48] not-italic text-[16px] text-black text-center">
              Jenjang Sekolah Dasar (SD) di Sekolah Alam Indonesia adalah fase
              membangun fondasi belajar seumur hidup. Tujuan utamanya adalah
              agar anak mampu belajar cara belajar—sebuah kemampuan dasar yang
              akan menjadi bekal utama mereka menghadapi berbagai tantangan di
              masa depan.
            </p>
            <button
          type="button"
              onClick={() => {
                navigateToCurriculum();
                onActivate();
              }}
              className="bg-[#52a228] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0 hover:bg-[#458a23] transition-colors mt-2 cursor-pointer"
            >
              <p className="font-formata leading-[1.16] not-italic text-[16px] text-center text-nowrap text-white whitespace-pre">
                Selengkapnya
              </p>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full transition-all duration-300 hover:shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)] cursor-pointer"
          onClick={() => onActivate()}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {/* Background gradient */}
          <div className="absolute left-0 top-1/2 h-[447px] w-[140px] -translate-y-1/2 overflow-clip rounded-[inherit]">
            <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]">
              <svg
              aria-hidden="true"
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 474 352"
              >
                <path d={svgPathsKbtk.p226bbe00} fill="#7BD04B" opacity="0.3" />
              </svg>
            </div>

            {/* Illustration */}
            <div
              className={`absolute h-[279.273px] left-[-1px] top-[185px] w-[133.633px] transition-transform duration-500 ease-out ${
                state === "Hover" ? "scale-[1.145]" : "scale-100"
              }`}
            >
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgGroup89}
              />
            </div>
          </div>

          {/* Border */}
          <div
            aria-hidden="true"
            className={`absolute border-4 border-[#52a228] border-solid inset-0 pointer-events-none rounded-[80px] transition-opacity duration-300 ${
              state === "Hover" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      )}
    </div>
  );
}

function JourneyIst({
  isActive,
  onActivate,
}: {
  isActive: boolean;
  onActivate: () => void;
}) {
  const { state, onMouseEnter, onMouseLeave } = useJourneyCardState(isActive);
  const navigateToCurriculum = useCurriculumNavigation("inclusive");

  return (
    <div
      className={`relative rounded-[80px] overflow-hidden transition-colors duration-300 ease-in-out w-full ${
        state === "Focused"
          ? "bg-white h-[170px] max-w-[654px]"
          : "bg-[#ebb3f5] h-[170px]"
      }`}
    >
      {state === "Focused" ? (
        <div className="flex flex-row items-center w-full h-full animate-in fade-in duration-500">
          <div className="box-border content-stretch flex gap-[16px] items-center px-[20px] py-[16px] relative h-full w-full min-w-0">
            {/* Frame23 - Logo */}
            <div className="h-[120px] relative shrink-0 w-[120px]">
              <svg
              aria-hidden="true"
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 140 138"
              >
                <g id="Frame 23">
                  <g clipPath="url(#clip0_1_840)">
                    <rect
                      fill="var(--fill-0, #EBB3F5)"
                      height="138"
                      rx="69"
                      width="140"
                    />
                    <path
                      d={svgPathsExpanded.p3348d1e0}
                      fill="var(--fill-0, #D766EB)"
                      id="path1"
                      opacity="0.3"
                    />
                    <g id="g9">
                      <path
                        d={svgPathsExpanded.p7165b80}
                        fill="var(--fill-0, #461B1B)"
                        id="path35"
                      />
                      <path
                        d={svgPathsExpanded.p2ab8f100}
                        fill="var(--fill-0, #461B1B)"
                        id="path177-3"
                      />
                      <path
                        d={svgPathsExpanded.pa432f00}
                        fill="var(--fill-0, #461B1B)"
                        id="path178"
                      />
                      <path
                        d={svgPathsExpanded.p27690780}
                        fill="var(--fill-0, #461B1B)"
                        id="path179-27"
                      />
                      <path
                        d={svgPathsExpanded.p106c9480}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path180"
                      />
                      <path
                        d={svgPathsExpanded.p34846200}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path181-3"
                      />
                      <path
                        d={svgPathsExpanded.p22990180}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path182"
                      />
                      <path
                        d={svgPathsExpanded.p3bc17f00}
                        fill="var(--fill-0, #F46A28)"
                        id="path183-9"
                      />
                      <path
                        d={svgPathsExpanded.p298d3b00}
                        fill="var(--fill-0, #F46A28)"
                        id="path184"
                      />
                      <path
                        d={svgPathsExpanded.pfbfdf70}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path185-7"
                      />
                      <path
                        d={svgPathsExpanded.p1b61b780}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path186"
                      />
                      <path
                        d={svgPathsExpanded.p3092d1a0}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path187-7"
                      />
                      <path
                        d={svgPathsExpanded.p3498f600}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path188"
                      />
                      <path
                        d={svgPathsExpanded.p3628f80}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path189-9"
                      />
                      <path
                        d={svgPathsExpanded.pb9ad00}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path190"
                      />
                      <path
                        d={svgPathsExpanded.p384a0080}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path191-5"
                      />
                      <path
                        d={svgPathsExpanded.pd470000}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path192"
                      />
                      <path
                        d={svgPathsExpanded.p2a8f1300}
                        fill="var(--fill-0, #F79767)"
                        id="path193-3"
                      />
                      <path
                        d={svgPathsExpanded.p3da9bf00}
                        fill="var(--fill-0, #461B1B)"
                        id="path194"
                      />
                      <path
                        d={svgPathsExpanded.p1f68f900}
                        fill="var(--fill-0, #796DBE)"
                        id="path195-3"
                      />
                      <path
                        d={svgPathsExpanded.p38525900}
                        fill="var(--fill-0, #796DBE)"
                        id="path196"
                      />
                      <path
                        d={svgPathsExpanded.pb76f800}
                        fill="var(--fill-0, #F46A28)"
                        id="path197-3"
                      />
                      <path
                        d={svgPathsExpanded.p15621100}
                        fill="var(--fill-0, #F46A28)"
                        id="path198"
                      />
                      <path
                        d={svgPathsExpanded.p2520c700}
                        fill="var(--fill-0, #342163)"
                        id="path199-8"
                      />
                      <path
                        d={svgPathsExpanded.p380a6400}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path200"
                      />
                      <path
                        d={svgPathsExpanded.p19f5c380}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path201-5"
                      />
                      <path
                        d={svgPathsExpanded.p25c91900}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path202"
                      />
                      <path
                        d={svgPathsExpanded.p38022880}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path203-8"
                      />
                      <path
                        d={svgPathsExpanded.p12938d00}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path204"
                      />
                      <path
                        d={svgPathsExpanded.p34e79380}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path205-9"
                      />
                      <path
                        d={svgPathsExpanded.p91afa00}
                        fill="var(--fill-0, #D9D1EC)"
                        id="path206"
                      />
                      <path
                        d={svgPathsExpanded.p22a3f1b2}
                        fill="var(--fill-0, #343142)"
                        id="path207-6"
                      />
                      <path
                        d={svgPathsExpanded.p4776b00}
                        fill="var(--fill-0, #343142)"
                        id="path208"
                      />
                      <path
                        d={svgPathsExpanded.p13dd7500}
                        fill="var(--fill-0, #461B1B)"
                        id="path209-0"
                      />
                      <path
                        d={svgPathsExpanded.p3eeea900}
                        fill="var(--fill-0, #461B1B)"
                        id="path210"
                      />
                      <path
                        d={svgPathsExpanded.p3148d9f0}
                        fill="var(--fill-0, #461B1B)"
                        id="path211-4"
                      />
                      <path
                        d={svgPathsExpanded.p1643ad00}
                        fill="var(--fill-0, #F79767)"
                        id="path212"
                      />
                      <path
                        d={svgPathsExpanded.p30979300}
                        fill="var(--fill-0, #931CD8)"
                        id="path213-2"
                      />
                      <path
                        d={svgPathsExpanded.p244cf540}
                        fill="var(--fill-0, #F79767)"
                        id="path214"
                      />
                      <path
                        d={svgPathsExpanded.p1f81ed80}
                        fill="var(--fill-0, #F79767)"
                        id="path215-3"
                      />
                      <path
                        d={svgPathsExpanded.p2907d400}
                        fill="var(--fill-0, #461B1B)"
                        id="path216-3"
                      />
                      <path
                        d={svgPathsExpanded.p2a854400}
                        fill="var(--fill-0, #461B1B)"
                        id="path217-7"
                      />
                      <path
                        d={svgPathsExpanded.p31a5d570}
                        fill="var(--fill-0, #461B1B)"
                        id="path218"
                      />
                      <path
                        d={svgPathsExpanded.p15b2fe40}
                        fill="var(--fill-0, #931CD8)"
                        id="path219"
                      />
                      <path
                        d={svgPathsExpanded.p9bf3400}
                        fill="var(--fill-0, #931CD8)"
                        id="path220-0"
                      />
                      <path
                        d={svgPathsExpanded.p2a96b700}
                        fill="var(--fill-0, #461B1B)"
                        id="path221"
                      />
                      <path
                        d={svgPathsExpanded.p2b83b200}
                        fill="var(--fill-0, #461B1B)"
                        id="path222-0"
                      />
                      <path
                        d={svgPathsExpanded.p301efa00}
                        fill="var(--fill-0, #461B1B)"
                        id="path223-1"
                      />
                      <path
                        d={svgPathsExpanded.p31e57880}
                        fill="var(--fill-0, #461B1B)"
                        id="path224"
                      />
                      <path
                        d={svgPathsExpanded.p3f218ff2}
                        fill="var(--fill-0, #F79767)"
                        id="path225-03"
                      />
                      <path
                        d={svgPathsExpanded.p19310df0}
                        fill="var(--fill-0, #F14A4E)"
                        id="path226"
                      />
                      <path
                        d={svgPathsExpanded.pfaef980}
                        fill="var(--fill-0, #F14A4E)"
                        id="path227-0"
                      />
                      <path
                        d={svgPathsExpanded.p9923c00}
                        fill="var(--fill-0, #461B1B)"
                        id="path228"
                      />
                      <path
                        d={svgPathsExpanded.p2188d00}
                        fill="var(--fill-0, #F14A4E)"
                        id="path229-0"
                      />
                      <path
                        d={svgPathsExpanded.p9de6ec0}
                        fill="var(--fill-0, #461B1B)"
                        id="path230"
                      />
                      <path
                        d={svgPathsExpanded.p353dad00}
                        fill="var(--fill-0, #F79767)"
                        id="path231-3"
                      />
                      <path
                        d={svgPathsExpanded.p3f50f3d0}
                        fill="var(--fill-0, #461B1B)"
                        id="path232"
                      />
                      <path
                        d={svgPathsExpanded.p1989f500}
                        fill="var(--fill-0, #461B1B)"
                        id="path233-8"
                      />
                      <path
                        d={svgPathsExpanded.p135ad980}
                        fill="var(--fill-0, #461B1B)"
                        id="path234"
                      />
                      <path
                        d={svgPathsExpanded.p49b1000}
                        fill="var(--fill-0, #461B1B)"
                        id="path235-3"
                      />
                      <path
                        d={svgPathsExpanded.p3ddd7000}
                        fill="var(--fill-0, #461B1B)"
                        id="path236"
                      />
                      <path
                        d={svgPathsExpanded.p3812e500}
                        fill="var(--fill-0, #461B1B)"
                        id="path237-6"
                      />
                      <path
                        d={svgPathsExpanded.p23315300}
                        fill="var(--fill-0, #461B1B)"
                        id="path238"
                      />
                      <path
                        d={svgPathsExpanded.pc7f8e00}
                        fill="var(--fill-0, #461B1B)"
                        id="path239-0"
                      />
                      <path
                        d={svgPathsExpanded.p3562ad00}
                        fill="var(--fill-0, #461B1B)"
                        id="path240"
                      />
                      <path
                        d={svgPathsExpanded.pcb500c0}
                        fill="var(--fill-0, #F14A4E)"
                        id="path241-4"
                      />
                      <path
                        d={svgPathsExpanded.p28d68800}
                        fill="var(--fill-0, #F14A4E)"
                        id="path242"
                      />
                      <path
                        d={svgPathsExpanded.pe178b80}
                        fill="var(--fill-0, #461B1B)"
                        id="path243-0"
                      />
                      <path
                        d={svgPathsExpanded.p480f700}
                        fill="var(--fill-0, #461B1B)"
                        id="path244"
                      />
                      <path
                        d={svgPathsExpanded.p2ff2c300}
                        fill="var(--fill-0, #461B1B)"
                        id="path245-9"
                      />
                      <path
                        d={svgPathsExpanded.p320a0d00}
                        fill="var(--fill-0, #461B1B)"
                        id="path246"
                      />
                      <path
                        d={svgPathsExpanded.p26269e00}
                        fill="var(--fill-0, #F14A4E)"
                        id="path247-2"
                      />
                    </g>
                  </g>
                </g>
                <defs>
                  <clipPath id="clip0_1_840">
                    <rect fill="white" height="138" rx="69" width="140" />
                  </clipPath>
                </defs>
              </svg>
            </div>

            {/* Frame26 - Content and Button */}
            <div className="flex gap-[12px] items-center min-w-0 relative overflow-hidden">
              {/* Frame147 - Text Content */}
              <div className="flex flex-col gap-[6px] items-start min-w-0 not-italic relative overflow-hidden">
                <p className="font-formata leading-[1.16] relative text-[#637184] text-[20px] truncate w-full">
                  SAI IST
                </p>
                <p className="font-formata leading-[1.3] relative text-[14px] text-black line-clamp-2 w-full">
                  Lingkungan belajar di KB TK SAI dirancang sebagai
                  &quot;laboratorium kehidupan&quot;: ruang kelas terbuka, kebun
                  kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari
                  alam yang memberi kebebasan sekaligus arah dalam pembelajaran.
                </p>
              </div>

              {/* Frame25 - Button */}
              <button
          type="button"
                onClick={() => {
                  navigateToCurriculum();
                  onActivate();
                }}
                className="bg-[#931cd8] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0 hover:bg-[#7d16ba] transition-colors mt-2 cursor-pointer"
              >
                <p className="font-formata leading-[1.16] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">
                  Selengkapnya
                </p>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full transition-all duration-300 hover:shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)] cursor-pointer"
          onClick={() => onActivate()}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="absolute h-[474px] left-[-12px] top-[-183px] w-[638px]">
            <svg
              aria-hidden="true"
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 638 474"
            >
              <path d={svgPaths.p20027e40} fill="#D766EB" opacity="0.3" />
            </svg>
          </div>

          {/* Illustration that scales up on hover */}
          <div
            className={`absolute flex h-[calc(1px*((var(--transform-inner-width)*0.13173453509807587)+(var(--transform-inner-height)*0.9912850260734558)))] items-center justify-center left-[-31px] top-[-2px] w-[calc(1px*((var(--transform-inner-height)*0.13173453509807587)+(var(--transform-inner-width)*0.9912850260734558)))] transition-transform duration-500 ease-out ${state === "Hover" ? "scale-[1.145]" : "scale-100"}`}
            style={
              {
                "--transform-inner-width": "231.140625",
                "--transform-inner-height": "306.484375",
              } as CSSProperties
            }
          >
            <div className="flex-none rotate-[352.43deg]">
              <div className="h-[306.493px] relative w-[231.151px]">
                <img
                  alt=""
                  className="block max-w-none size-full"
                  src={imgG10}
                />
              </div>
            </div>
          </div>

          {/* Border - fades in on hover */}
          <div
            aria-hidden="true"
            className={`absolute border-4 border-[#be6fec] border-solid inset-0 pointer-events-none rounded-[80px] transition-opacity duration-300 ${state === "Hover" ? "opacity-100" : "opacity-0"}`}
          />

          <p className="absolute font-formata font- leading-[1.4] right-[60px] not-italic text-[#931cd8] text-[28px] text-center text-nowrap top-[calc(50%-19px)] whitespace-pre">
            SAI IST
          </p>
        </button>
      )}
    </div>
  );
}

function JourneySl({
  isActive,
  onActivate,
}: {
  isActive: boolean;
  onActivate: () => void;
}) {
  const { state, onMouseEnter, onMouseLeave } = useJourneyCardState(isActive);
  const navigateToCurriculum = useCurriculumNavigation("secondary");

  return (
    <div
      className={`relative rounded-[80px] overflow-hidden transition-colors duration-300 ease-in-out ${
        state === "Focused"
          ? "bg-white w-[344px] h-[500px]"
          : "bg-[#b9e0fe] w-[140px] h-[500px]"
      }`}
    >
      {state === "Focused" ? (
        <div className="flex flex-col items-center justify-start size-full p-4 animate-in fade-in duration-500">
          {/* Avatar */}
          <div className="size-[120px] mt-4">
            <img
              alt=""
              className="block max-w-none size-full"
              src={imgSlAvatar}
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[10px] items-center mt-4 px-4">
            <p className="font-formata leading-[1.16] not-italic text-[#0a92ed] text-[23px] text-center">
              SAI SL
            </p>
            <p className="font-formata leading-[1.48] not-italic text-[16px] text-black text-center">
              Jenjang Sekolah Lanjutan (SL) di Sekolah Alam Indonesia adalah
              tahap di mana siswa mengembangkan kemampuan berpikir kritis dan
              kemandirian. Program pembelajaran dirancang untuk mempersiapkan
              mereka menghadapi tantangan akademik dan kehidupan yang lebih
              kompleks.
            </p>
            <button
          type="button"
              onClick={() => {
                navigateToCurriculum();
                onActivate();
              }}
              className="bg-[#0a92ed] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0 hover:bg-[#0878c3] transition-colors mt-2 cursor-pointer"
            >
              <p className="font-formata leading-[1.16] not-italic text-[16px] text-center text-nowrap text-white whitespace-pre">
                Selengkapnya
              </p>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full transition-all duration-300 hover:shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)] cursor-pointer"
          onClick={() => onActivate()}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {/* Background gradient */}
          <div className="absolute left-0 top-1/2 h-[447px] w-[140px] -translate-y-1/2 overflow-clip rounded-[inherit]">
            <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]">
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgSlPath}
              />
            </div>

            {/* Illustration */}
            <div
              className={`absolute h-[352.499px] left-[12px] top-[111.73px] w-[119.921px] transition-transform duration-500 ease-out ${
                state === "Hover" ? "scale-[1.145]" : "scale-100"
              }`}
            >
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgSlGroup}
              />
            </div>
          </div>

          {/* Border */}
          <div
            aria-hidden="true"
            className={`absolute border-4 border-[#0a92ed] border-solid inset-0 pointer-events-none rounded-[80px] transition-opacity duration-300 ${
              state === "Hover" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      )}
    </div>
  );
}

function JourneyBless({
  isActive,
  onActivate,
}: {
  isActive: boolean;
  onActivate: () => void;
}) {
  const { state, onMouseEnter, onMouseLeave } = useJourneyCardState(isActive);
  const navigateToCurriculum = useCurriculumNavigation("saibless");

  return (
    <div
      className={`relative rounded-[80px] overflow-hidden transition-colors duration-300 ease-in-out ${
        state === "Focused"
          ? "bg-white w-[344px] h-[500px]"
          : "bg-[#f0a9b8] w-[140px] h-[500px]"
      }`}
    >
      {state === "Focused" ? (
        <div className="flex flex-col items-center justify-start size-full p-4 animate-in fade-in duration-500">
          {/* Avatar */}
          <div className="size-[120px] mt-4">
            <img
              alt=""
              className="block max-w-none size-full"
              src={imgBlessAvatar}
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-[10px] items-center mt-4 px-4">
            <p className="font-formata leading-[1.16] not-italic text-[#ae1e3d] text-[23px] text-center">
              SAI BLESS
            </p>
            <p className="font-formata leading-[1.48] not-italic text-[16px] text-black text-center">
              Lingkungan belajar di KB TK SAI dirancang sebagai
              &quot;laboratorium kehidupan&quot;: ruang kelas terbuka, kebun
              kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam
              yang memberi kebebasan sekaligus arah dalam pembelajaran.
            </p>
            <button
          type="button"
              onClick={() => {
                navigateToCurriculum();
                onActivate();
              }}
              className="bg-[#ae1e3d] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0 hover:bg-[#931a35] transition-colors mt-2 cursor-pointer"
            >
              <p className="font-formata leading-[1.16] not-italic text-[16px] text-center text-nowrap text-white whitespace-pre">
                Selengkapnya
              </p>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full transition-all duration-300 hover:shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)] cursor-pointer"
          onClick={() => onActivate()}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          {/* Background gradient */}
          <div className="absolute left-0 top-1/2 h-[447px] w-[140px] -translate-y-1/2 overflow-clip rounded-[inherit]">
            <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]">
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgBlessPath}
              />
            </div>

            {/* Illustration */}
            <div
              className={`absolute h-[405.684px] left-[-2.32px] top-[82px] w-[148.562px] transition-transform duration-500 ease-out ${
                state === "Hover" ? "scale-[1.145]" : "scale-100"
              }`}
            >
              <img
                alt=""
                className="block max-w-none size-full"
                src={imgBlessGroup}
              />
            </div>
          </div>

          {/* Border */}
          <div
            aria-hidden="true"
            className={`absolute border-4 border-[#ae1e3d] border-solid inset-0 pointer-events-none rounded-[80px] transition-opacity duration-300 ${
              state === "Hover" ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>
      )}
    </div>
  );
}

export default function JourneyCardsCompleted() {
  const [activeJourney, setActiveJourney] = useState<JourneyType>(null);
  const zoom = useDesignZoom();

  return (
    <div className="flex max-w-[860px] flex-col gap-6" style={{ zoom }}>
      {/* Journey Header - always show */}
      <JourneyHeader activeJourney={activeJourney} />

      <div className="flex gap-8">
        <JourneyKbtk
          isActive={activeJourney === "KBTK"}
          onActivate={() =>
            setActiveJourney(activeJourney === "KBTK" ? null : "KBTK")
          }
        />
        <JourneySd
          isActive={activeJourney === "SD"}
          onActivate={() =>
            setActiveJourney(activeJourney === "SD" ? null : "SD")
          }
        />
        <JourneySl
          isActive={activeJourney === "SL"}
          onActivate={() =>
            setActiveJourney(activeJourney === "SL" ? null : "SL")
          }
        />
        <JourneyBless
          isActive={activeJourney === "BLESS"}
          onActivate={() =>
            setActiveJourney(activeJourney === "BLESS" ? null : "BLESS")
          }
        />
      </div>
      <JourneyIst
        isActive={activeJourney === "IST"}
        onActivate={() =>
          setActiveJourney(activeJourney === "IST" ? null : "IST")
        }
      />
    </div>
  );
}
