import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Unit Usaha"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-4"
        decorationColor="custom-pink-SAI-5"
      />

      <div className="self-stretch px-60 pt-10 pb-20 inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
  <div className="self-stretch justify-start text-neutral-600 text-lg font-normal font-formata leading-7">Unit usaha ini berupa unit pendukung untuk mewujudkan cita-cita SAI. Bukan untuk profit saja. Tujuannya untuk menarik para filantropi yang ingin berkolaborasi bisnis dalam rangka sebagian dana keuntungan usaha untuk menyokong misi SAI</div>
  <div className="self-stretch inline-flex justify-start items-center gap-6">
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Mart</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI ‘Healthy Food’</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Trans</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Farm</div>
      </div>
    </div>
  </div>
  <div className="self-stretch inline-flex justify-start items-center gap-6">
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Waste Management</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Creative</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Publishing</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Warehouse</div>
      </div>
    </div>
  </div>
  <div className="self-stretch inline-flex justify-start items-center gap-6">
    <div data-state="Default" className="flex-1 self-stretch px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Research Center</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 self-stretch px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Edu Living</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">Koperasi Sinergi Amal Ihsan</div>
      </div>
    </div>
    <div data-state="Default" className="flex-1 px-2.5 pt-2.5 pb-4 opacity-0 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 inline-flex flex-col justify-start items-start gap-1">
      <img className="self-stretch h-44 rounded-lg" src="https://placehold.co/262x179" />
      <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
        <div className="self-stretch justify-start text-neutral-700 text-lg font-medium font-formata leading-6">SAI Warehouse</div>
      </div>
    </div>
  </div>
</div>



      <Footer />
    </div>
  );
}
