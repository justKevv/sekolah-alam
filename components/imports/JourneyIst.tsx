import svgPaths from "./svg-b6fm7abp05";
import { imgFrame23, imgG9, imgG10 } from "./svg-gnphy";
type JourneyIstProps = {
  className?: string;
  state?: "Default" | "Hover" | "Focused";
};

/**
 * @figmaAssetKey ff593fa8be004d4d74de1a8fc0ed44f6cf701af8
 */
function JourneyIst({ className, state = "Default" }: JourneyIstProps) {
  if (state === "Focused") {
    return (
      <div className={className} data-name="State=Focused">
        <div className="h-[138px] relative shrink-0 w-[140px]">
          <img alt="" className="block max-w-none size-full" src={imgFrame23} />
        </div>
        <div className="basis-0 content-stretch flex gap-[16px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
          <div className="basis-0 content-stretch flex flex-col gap-[16px] grow items-start min-h-px min-w-px not-italic relative shrink-0">
            <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] relative shrink-0 text-[#637184] text-[23px] w-full">SAI IST</p>
            <p className="font-['Formata:Regular',sans-serif] leading-[1.48] relative shrink-0 text-[16px] text-black w-full">Lingkungan belajar di KB TK SAI dirancang sebagai “laboratorium kehidupan”: ruang kelas terbuka, kebun kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam yang memberi kebebasan sekaligus arah dalam pembelajaran.</p>
          </div>
          <div className="bg-[#931cd8] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0">
            <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">Selengkapnya</p>
          </div>
        </div>
      </div>
    );
  }
  if (state === "Hover") {
    return (
      <button className={className} data-name="State=Hover">
        <div className="h-[120px] overflow-clip relative rounded-[inherit] w-[878px]">
          <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.13173453509807587)+(var(--transform-inner-height)*0.9912850260734558)))] items-center justify-center left-[-46px] top-[-35px] w-[calc(1px*((var(--transform-inner-height)*0.13173453509807587)+(var(--transform-inner-width)*0.9912850260734558)))]" style={{ "--transform-inner-width": "264.671875", "--transform-inner-height": "350.9375" } as React.CSSProperties}>
            <div className="flex-none rotate-[352.43deg]">
              <div className="h-[350.948px] relative w-[264.678px]" data-name="g9">
                <img alt="" className="block max-w-none size-full" src={imgG9} />
              </div>
            </div>
          </div>
          <div className="absolute h-[474px] left-[-12px] top-[-183px] w-[638px]" data-name="path1">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 638 474">
              <path d={svgPaths.p20027e40} fill="var(--fill-0, #D766EB)" id="path1" opacity="0.3" />
            </svg>
          </div>
          <p className="absolute font-['Formata:Regular',sans-serif] leading-[1.4] left-[764.5px] not-italic text-[#931cd8] text-[28px] text-center text-nowrap top-[calc(50%-19px)] translate-x-[-50%] whitespace-pre">SAI IST</p>
        </div>
        <div aria-hidden="true" className="absolute border-4 border-[#be6fec] border-solid inset-0 pointer-events-none rounded-[80px] shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)]" />
      </button>
    );
  }
  return (
    <div className={className} data-name="State=Default">
      <div className="absolute h-[474px] left-[-12px] top-[-183px] w-[638px]" data-name="path1">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 638 474">
          <path d={svgPaths.p20027e40} fill="var(--fill-0, #D766EB)" id="path1" opacity="0.3" />
        </svg>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.13173453509807587)+(var(--transform-inner-height)*0.9912850260734558)))] items-center justify-center left-[-31px] top-[-2px] w-[calc(1px*((var(--transform-inner-height)*0.13173453509807587)+(var(--transform-inner-width)*0.9912850260734558)))]" style={{ "--transform-inner-width": "231.140625", "--transform-inner-height": "306.484375" } as React.CSSProperties}>
        <div className="flex-none rotate-[352.43deg]">
          <div className="h-[306.493px] relative w-[231.151px]" data-name="g9">
            <img alt="" className="block max-w-none size-full" src={imgG10} />
          </div>
        </div>
      </div>
      <p className="absolute font-['Formata:Regular',sans-serif] leading-[1.4] left-[764.5px] not-italic text-[#931cd8] text-[28px] text-center text-nowrap top-[calc(50%-19px)] translate-x-[-50%] whitespace-pre">SAI IST</p>
    </div>
  );
}

export default function JourneyIst1() {
  return <JourneyIst className="bg-[#ebb3f5] overflow-clip relative rounded-[80px] size-full" />;
}