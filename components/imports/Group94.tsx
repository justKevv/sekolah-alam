function Frame27() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative rounded-[25px] shrink-0 size-[34px]">
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[#52a228] text-[16px] text-center w-full">1</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 top-[7px]">
      <Frame27 />
      <p className="font-['Formata:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[28px] text-center text-nowrap text-white whitespace-pre">SAI KBTK</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative rounded-[25px] shrink-0 size-[34px]">
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[#52a228] text-[16px] text-center w-full">2</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[200px] top-[7px]">
      <Frame32 />
      <p className="font-['Formata:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[28px] text-center text-nowrap text-white whitespace-pre">SAI SD</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative rounded-[25px] shrink-0 size-[34px]">
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[#52a228] text-[16px] text-center w-full">3</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame34 />
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[40px] text-center text-nowrap text-white whitespace-pre">SAI SL</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center pl-[42px] pr-0 py-0 relative w-full">
          <p className="font-['Formata:Regular',sans-serif] leading-[1.48] not-italic relative shrink-0 text-[16px] text-white w-[162px]">Mengantarkan anak menuju kedewasaan</p>
        </div>
      </div>
    </div>
  );
}

function Frame97() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-[463px] top-0 w-[158px]">
      <Frame30 />
      <Frame33 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative rounded-[25px] shrink-0 size-[34px]">
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[#52a228] text-[16px] text-center w-full">4</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[742px] top-[7px]">
      <Frame35 />
      <p className="font-['Formata:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[28px] text-center text-nowrap text-white whitespace-pre">SAI BLESS</p>
    </div>
  );
}

export default function Group94() {
  return (
    <div className="relative size-full">
      <Frame28 />
      <Frame29 />
      <Frame97 />
      <Frame31 />
      <div className="absolute h-0 left-[342px] top-[23px] w-[90px]">
        <div className="absolute bottom-[-1.5px] left-0 right-0 top-[-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 90 3">
            <path d="M0 1.5H90" id="Vector 28" stroke="var(--stroke-0, white)" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[638px] top-[23px] w-[90px]">
        <div className="absolute bottom-[-1.5px] left-0 right-0 top-[-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 90 3">
            <path d="M0 1.5H90" id="Vector 28" stroke="var(--stroke-0, white)" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}