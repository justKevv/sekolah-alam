import { imgFrame23, imgPath1, imgGroup91, imgPath2, imgGroup92 } from "./svg-f9wze";
type JourneySaiBlessProps = {
  className?: string;
  state?: "Default" | "Hover" | "Focused";
};

/**
 * @figmaAssetKey 888ebff6944ba7373c11173bcd2bf6b0e9fb9f76
 */
function JourneySaiBless({ className, state = "Default" }: JourneySaiBlessProps) {
  if (state === "Focused") {
    return (
      <div className={className} data-name="State=Focused">
        <div className="absolute left-[112px] size-[120px] top-[16px]">
          <img alt="" className="block max-w-none size-full" src={imgFrame23} />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-[16px] top-[160px] w-[312px]">
          <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] min-w-full not-italic relative shrink-0 text-[#ae1e3d] text-[23px] text-center w-[min-content]">SAI BLESS</p>
          <p className="font-['Formata:Regular',sans-serif] leading-[1.48] min-w-full not-italic relative shrink-0 text-[16px] text-black text-center w-[min-content]">Lingkungan belajar di KB TK SAI dirancang sebagai “laboratorium kehidupan”: ruang kelas terbuka, kebun kecil, dapur anak, pojok eksplorasi, serta tempat duduk dari alam yang memberi kebebasan sekaligus arah dalam pembelajaran.</p>
          <div className="bg-[#ae1e3d] box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip p-[16px] relative rounded-[56px] shrink-0">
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
          <div className="absolute h-[499.492px] left-[-31px] top-[38px] w-[182.915px]">
            <img alt="" className="block max-w-none size-full" src={imgGroup91} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-4 border-[#ae1e3d] border-solid inset-0 pointer-events-none rounded-[80px] shadow-[10px_10px_0.4px_0px_rgba(0,0,0,0.3)]" />
      </div>
    );
  }
  return (
    <div className={className} data-name="State=Default">
      <div className="absolute h-[352px] left-[-143px] top-[55px] w-[474px]" data-name="path1">
        <img alt="" className="block max-w-none size-full" src={imgPath2} />
      </div>
      <div className="absolute h-[405.684px] left-[-2.32px] top-[82px] w-[148.562px]">
        <img alt="" className="block max-w-none size-full" src={imgGroup92} />
      </div>
    </div>
  );
}

export default function JourneySaiBless1() {
  return <JourneySaiBless state="Focused" className="bg-white relative rounded-[80px] size-full" />;
}