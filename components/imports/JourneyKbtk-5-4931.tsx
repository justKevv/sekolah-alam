import svgPaths from "./svg-mmd17s2aco";
import { imgFrame23, imgPath1, imgGroup92, imgGroup93 } from "./svg-ef9ql";
type JourneyKbtkProps = {
  className?: string;
  state?: "Default" | "Hover" | "Focused";
};

/**
 * @figmaAssetKey 007dd95aa6adb97ceb900de4aa204ca16981a020
 */
function JourneyKbtk({ className, state = "Default" }: JourneyKbtkProps) {
  if (state === "Focused") {
    return (
      <div className={className} data-name="State=Focused">
        <div className="absolute left-[112px] size-[120px] top-[16px]">
          <img alt="" className="block max-w-none size-full" src={imgFrame23} />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-[16px] top-[160px] w-[312px]">
          <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] min-w-full not-italic relative shrink-0 text-[#f76418] text-[0px] text-[23px] text-center w-[min-content]">SAI KBTK</p>
          <p className="font-['Formata:Regular',sans-serif] leading-[1.48] min-w-full not-italic relative shrink-0 text-[16px] text-black text-center w-[min-content]">Lingkungan belajar di KB TK SAI dirancang sebagai “laboratorium kehidupan”: ruang kelas terbuka, kebun kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam yang memberi kebebasan sekaligus arah dalam pembelajaran.</p>
          <div className="bg-[#f76418] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0">
            <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">Selengkapnya</p>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Hover") {
    return (
      <div className={className} data-name="State=Hover">
        <div className="h-[447px] overflow-clip relative rounded-[inherit] w-[140px]">
          <div className="absolute h-[401px] left-[-176px] top-[38px] w-[540px]" data-name="path1">
            <img alt="" className="block max-w-none size-full" src={imgPath1} />
          </div>
          <div className="absolute h-[270.462px] left-[7.58px] top-[183.58px] w-[131.795px]">
            <img alt="" className="block max-w-none size-full" src={imgGroup92} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-4 border-[#fa863d] border-solid inset-0 pointer-events-none rounded-[80px] shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)]" />
      </div>
    );
  }
  return (
    <div className={className} data-name="State=Default">
      <div className="h-[447px] overflow-clip relative rounded-[inherit] w-[140px]">
        <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]" data-name="path1">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 474 352">
            <path d={svgPaths.p226bbe00} fill="var(--fill-0, #FA863D)" id="path1" opacity="0.3" />
          </svg>
        </div>
        <div className="absolute h-[237.406px] left-[12px] top-[217px] w-[115.687px]">
          <img alt="" className="block max-w-none size-full" src={imgGroup93} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#fa863d] border-solid inset-0 pointer-events-none rounded-[80px]" />
    </div>
  );
}

export default function JourneyKbtk1() {
  return <JourneyKbtk className="bg-[#fdd2ab] relative rounded-[80px] size-full" />;
}