function Frame27() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[10px] items-center justify-center p-[10px] relative rounded-[25px] shrink-0 size-[34px]">
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[#52a228] text-[16px] text-center w-full">1</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame27 />
      <p className="font-['Formata-Medium:Medium',sans-serif] leading-[1.16] not-italic relative shrink-0 text-[40px] text-center text-nowrap text-white whitespace-pre">SAI KBTK</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center pl-[50px] pr-0 py-0 relative w-full">
          <p className="font-['Formata:Regular',sans-serif] leading-[1.48] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Tuntas motorik dan siap belajar</p>
        </div>
      </div>
    </div>
  );
}

function Frame79() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-0 top-0 w-[221px]">
      <Frame28 />
      <Frame33 />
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
    <div className="absolute content-stretch flex gap-[8px] items-center left-[393.25px] top-[7px]">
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
    <div className="absolute content-stretch flex gap-[8px] items-center left-[575.25px] top-[7px]">
      <Frame34 />
      <p className="font-['Formata:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[28px] text-center text-nowrap text-white whitespace-pre">SAI SL</p>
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
    <div className="absolute content-stretch flex gap-[8px] items-center left-[723.5px] top-[7px]">
      <Frame35 />
      <p className="font-['Formata:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[28px] text-center text-nowrap text-white whitespace-pre">SAI BLESS</p>
    </div>
  );
}

export default function Group94() {
  return (
    <div className="relative size-full">
      <Frame79 />
      <Frame29 />
      <Frame30 />
      <Frame31 />
      <div className="absolute h-0 left-[235.25px] top-[23px] w-[148px]">
        <div className="absolute bottom-[-1.5px] left-0 right-0 top-[-1.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 148 3">
            <path d="M0 1.5H148" id="Vector 28" stroke="var(--stroke-0, white)" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}