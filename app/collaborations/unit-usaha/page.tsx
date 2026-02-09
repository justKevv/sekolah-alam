import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader
        title="Unit Usaha"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-4"
        decorationColor="custom-pink-SAI-5"
      />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6 overflow-hidden">
          <div className="self-stretch justify-start text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-6 md:leading-7">
            Unit usaha ini berupa unit pendukung untuk mewujudkan cita-cita SAI.
            Bukan untuk profit saja. Tujuannya untuk menarik para filantropi
            yang ingin berkolaborasi bisnis dalam rangka sebagian dana
            keuntungan usaha untuk menyokong misi SAI
          </div>

          {/* First Row - 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {["SAI Mart", "SAI 'Healthy Food'", "SAI Trans", "SAI Farm"].map((name) => (
              <div
                key={name}
                data-state="Default"
                className="px-2.5 pt-2.5 pb-4 bg-white rounded-xl sm:rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1"
              >
                <img
                  className="self-stretch h-32 sm:h-40 md:h-44 rounded-lg"
                  src="https://placehold.co/262x179"
                />
                <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
                  <div className="self-stretch justify-start text-neutral-700 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
                    {name}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row - 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {["SAI Waste Management", "SAI Creative", "SAI Publishing", "SAI Warehouse"].map((name) => (
              <div
                key={name}
                data-state="Default"
                className="px-2.5 pt-2.5 pb-4 bg-white rounded-xl sm:rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1"
              >
                <img
                  className="self-stretch h-32 sm:h-40 md:h-44 rounded-lg"
                  src="https://placehold.co/262x179"
                />
                <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
                  <div className="self-stretch justify-start text-neutral-700 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
                    {name}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Third Row - 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {["SAI Research Center", "SAI Edu Living", "Koperasi Sinergi Amal Ihsan", { name: "SAI Warehouse", hidden: true }].map((item) => {
              const name = typeof item === 'string' ? item : item.name;
              const hidden = typeof item === 'string' ? false : item.hidden;
              return (
                <div
                  key={name}
                  data-state="Default"
                  className={`px-2.5 pt-2.5 pb-4 bg-white rounded-xl sm:rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1 ${hidden ? 'opacity-0 hidden md:flex' : ''}`}
                >
                  <img
                    className="self-stretch h-32 sm:h-40 md:h-44 rounded-lg"
                    src="https://placehold.co/262x179"
                  />
                  <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
                    <div className="self-stretch justify-start text-neutral-700 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
                      {name}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}