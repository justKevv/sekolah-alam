import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  const alumni = [
    { name: "Amy Maharati", journey: "Jaguar Engineer, Mercedes" },
    { name: "Nisa", journey: "Guru di Sidrah Forest School Australia" },
    { name: "Shofi", journey: "Melbourne, Australia" },
    { name: "Yahya", journey: "Urban Planner, Prancis" },
    { name: "Faris", journey: "Mahasiswa Al Azhar, Kairo" },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        opacity={40}
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader
        title="Alumni"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-2"
        decorationColor="custom-pink-SAI-3"
      />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
          {/* Description Section */}
          <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-relaxed">
            Rumpun Alumni Sekolah Alam Indonesia (RUPA SAI), wadah resmi yang
            menjadi wajah para alumni SAI — mereka yang lahir dan tumbuh dalam
            proses pendidikan dan pengalaman unik di Sekolah Alam Indonesia.
            <br />
            <br />
            RUPA adalah cerminan dari perjalanan panjang para alumni yang telah
            melewati proses belajar yang menyatukan pengetahuan, kreativitas,
            dan kecintaan terhadap alam. Melalui pengalaman pendidikan di SAI,
            para alumni tidak hanya dibekali ilmu, tetapi juga nilai-nilai
            karakter yang kuat serta semangat kolaborasi dan kepedulian sosial.
            <br />
            <br />
            Sebagai komunitas yang solid, RUPA menjadi tempat para alumni untuk
            terus menjaga hubungan, berbagi inspirasi, dan berkontribusi dalam
            berbagai kegiatan yang mendukung perkembangan pribadi dan kemajuan
            sekolah. Alumni SAI adalah bukti hidup bahwa pendidikan yang
            berbasis pada alam dan kreativitas mampu mencetak individu yang
            tangguh, inovatif, dan peduli terhadap lingkungan serta sesama.
            <br />
            <br />
            Mari bersama-sama kita rawat dan kembangkan semangat kebersamaan ini
            dalam Rumpun Alumni SAI, sebagai wujud nyata kontribusi untuk masa
            depan yang lebih baik.
          </div>

          {/* Gallery Section */}
          <div className="w-full pt-4 sm:pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image
              width={1024}
              height={684}
              className="w-full h-auto max-h-[644px] rounded-lg sm:rounded-2xl object-cover"
              src="/alumni.png"
              alt="Lokus SAI Main"
            />

            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-6">
              <Image width={1024} height={585} 
                className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover"
                src="/alumni-sm-1.png"
                alt="Gallery 1"
              />
              <Image width={1024} height={585} 
                className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover"
                src="/alumni-sm-2.png"
                alt="Gallery 2"
              />
              <img
                className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover"
                src="https://placehold.co/282x172"
                alt="Gallery 3"
              />
              <img
                className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover"
                src="https://placehold.co/282x172"
                alt="Gallery 4"
              />
            </div>

            {/* Navigation Buttons */}
            <button
              aria-label="Previous image"
              className="absolute left-1 sm:left-2 md:left-0 top-1/2 -translate-y-1/2 size-7 sm:size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-5 sm:size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-l-2 border-b-2 border-slate-900 rotate-45" />
              </div>
            </button>

            <button
              aria-label="Next image"
              className="absolute right-1 sm:right-2 md:right-0 top-1/2 -translate-y-1/2 size-7 sm:size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-5 sm:size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-r-2 border-t-2 border-slate-900 rotate-45" />
              </div>
            </button>
          </div>

          {/* Beyond Borders Section */}
          <div className="self-stretch flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-6 pt-4 sm:pt-6">
            <div className="self-stretch justify-start text-neutral-600 text-xl sm:text-2xl md:text-2xl font-medium font-formata leading-tight">
              Beyond Borders Journey
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-6 md:leading-7">
              Our alumni are now shining on the world stage - this is the
              journey.
            </div>
          </div>

          {/* Alumni Table - Responsive */}
          <div className="self-stretch flex flex-col justify-start items-center gap-3 sm:gap-4 w-full">
            {/* Desktop Table View */}
            <div className="hidden md:block w-full rounded-2xl outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden border border-stone-300">
              {/* Header Row */}
              <div className="w-full inline-flex justify-start items-center bg-zinc-300 border-b border-stone-300">
                <div className="w-32 p-4 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-base font-medium font-formata leading-6">
                    Foto
                  </div>
                </div>
                <div className="flex-1 p-4 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-base font-medium font-formata leading-6">
                    Nama
                  </div>
                </div>
                <div className="flex-1 p-4 flex justify-start items-center gap-2.5">
                  <div className="justify-start text-neutral-600 text-base font-medium font-formata leading-6">
                    Journey
                  </div>
                </div>
              </div>

              {/* Data Rows */}
              {alumni.map((person, index) => (
                <div key={index} className="w-full inline-flex justify-start items-start">
                  <div className="w-32 p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                    <div className="size-16 relative bg-stone-300 rounded-full overflow-hidden flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-stone-400 to-stone-300" />
                    </div>
                  </div>
                  <div className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                    <div className="justify-start text-neutral-600 text-base font-medium font-formata leading-6">
                      {person.name}
                    </div>
                  </div>
                  <div className="flex-1 self-stretch p-4 bg-white border-b border-zinc-300 flex justify-start items-center gap-2.5">
                    <div className="justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                      {person.journey}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="md:hidden w-full flex flex-col gap-3 sm:gap-4">
              {alumni.map((person, index) => (
                <div
                  key={index}
                  className="w-full p-4 bg-white rounded-xl sm:rounded-2xl border border-stone-300 flex flex-col gap-3"
                >
                  <div className="flex gap-3 sm:gap-4">
                    <div className="size-16 sm:size-20 relative bg-stone-300 rounded-full flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-stone-400 to-stone-300" />
                    </div>
                    <div className="flex-1 flex flex-col justify-start gap-1">
                      <div className="text-neutral-600 text-base sm:text-lg font-medium font-formata leading-6">
                        {person.name}
                      </div>
                      <div className="text-neutral-600 text-sm sm:text-base font-normal font-formata leading-5 sm:leading-6">
                        {person.journey}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* More Button */}
            <button className="mt-2 sm:mt-4 px-6 sm:px-8 py-3 sm:py-4 bg-custom-jingga-SAI-500 rounded-full flex justify-center items-center gap-2.5 overflow-hidden transition-all hover:bg-custom-jingga-SAI-600 active:scale-95">
              <div className="text-center text-white text-sm sm:text-base font-medium font-formata leading-5">
                Lebih Banyak
              </div>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}