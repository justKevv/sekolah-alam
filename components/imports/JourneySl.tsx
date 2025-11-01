import { imgFrame23, imgPath1, imgGroup93, imgPath2, imgGroup94 } from "./svg-zfdfs";
type JourneySlProps = {
  className?: string;
  state?: "Default" | "Hover" | "Focused";
};

/**
 * @figmaAssetKey 80664d8a1a6ff3c4dc186ade9b953c859d122465
 */
function JourneySl({ className, state = "Default" }: JourneySlProps) {
  if (state === "Focused") {
    return (
      <div className={className} data-name="State=Focused">
        <div className="absolute left-[112px] size-[120px] top-[16px]">
          <img alt="" className="block max-w-none size-full" src={imgFrame23} />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-[16px] top-[160px] w-[312px]">
          <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] min-w-full not-italic relative shrink-0 text-[#0a92ed] text-[23px] text-center w-[min-content]">SAI SL</p>
          <p className="font-['Formata:Regular',sans-serif] leading-[1.48] min-w-full not-italic relative shrink-0 text-[16px] text-black text-center w-[min-content]">Lingkungan belajar di KB TK SAI dirancang sebagai “laboratorium kehidupan”: ruang kelas terbuka, kebun kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam yang memberi kebebasan sekaligus arah dalam pembelajaran.</p>
          <div className="bg-[#0a92ed] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0">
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
          <div className="absolute h-[425.966px] left-[0.09px] top-[66px] w-[144.915px]">
            <img alt="" className="block max-w-none size-full" src={imgGroup93} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-4 border-[#0a92ed] border-solid inset-0 pointer-events-none rounded-[80px] shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)]" />
      </div>
    );
  }
  return (
    <div className={className} data-name="State=Default">
      <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]" data-name="path1">
        <img alt="" className="block max-w-none size-full" src={imgPath2} />
      </div>
      <div className="absolute h-[352.499px] left-[12px] top-[111.73px] w-[119.921px]">
        <img alt="" className="block max-w-none size-full" src={imgGroup94} />
      </div>
    </div>
  );
}

export default function JourneySl1() {
  return <JourneySl state="Focused" className="bg-white relative rounded-[80px] size-full" />;
}