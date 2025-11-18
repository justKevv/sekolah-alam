import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Alumni"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-2"
        decorationColor="custom-pink-SAI-3"
      />

      <div className="w-full flex px-40 justify-center items-start">
        <div className="w-full max-w-fit px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 pt-10 pb-20 flex flex-col justify-start items-start gap-6">
          <div className="w-full text-neutral-600 text-base sm:text-lg font-normal font-formata leading-relaxed">
            Rumpun Alumni Sekolah Alam Indonesia (RUPA SAI), wadah resmi yang menjadi wajah para alumni SAI — mereka yang lahir dan tumbuh dalam proses pendidikan dan pengalaman unik di Sekolah Alam Indonesia.
            <br/><br/>
            RUPA adalah cerminan dari perjalanan panjang para alumni yang telah melewati proses belajar yang menyatukan pengetahuan, kreativitas, dan kecintaan terhadap alam. Melalui pengalaman pendidikan di SAI, para alumni tidak hanya dibekali ilmu, tetapi juga nilai-nilai karakter yang kuat serta semangat kolaborasi dan kepedulian sosial.
            <br/><br/>
            Sebagai komunitas yang solid, RUPA menjadi tempat para alumni untuk terus menjaga hubungan, berbagi inspirasi, dan berkontribusi dalam berbagai kegiatan yang mendukung perkembangan pribadi dan kemajuan sekolah. Alumni SAI adalah bukti hidup bahwa pendidikan yang berbasis pada alam dan kreativitas mampu mencetak individu yang tangguh, inovatif, dan peduli terhadap lingkungan serta sesama.
            <br/><br/>
            Mari bersama-sama kita rawat dan kembangkan semangat kebersamaan ini dalam Rumpun Alumni SAI, sebagai wujud nyata kontribusi untuk masa depan yang lebih baik.
          </div>

          <div className="w-full pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image width={1024} height={684}
              className="w-full h-auto max-h-[644px] rounded-2xl object-cover"
              src="/alumni.png"
              alt="Lokus SAI Main"
            />

            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 1" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 2" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 3" />
              <img className="w-full h-32 sm:h-40 md:h-44 rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 4" />
            </div>

            {/* Left navigation button */}
            <button
              aria-label="Previous image"
              className="absolute left-2 md:left-0 top-[50%] -translate-y-1/2 size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-l-2 border-b-2 border-Primary-Biru-SAI-Biru-SAI-950 rotate-45" />
              </div>
            </button>

            {/* Right navigation button */}
            <button
              aria-label="Next image"
              className="absolute right-2 md:right-0 top-[50%] -translate-y-1/2 size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
            >
              <div className="size-6 flex items-center justify-center">
                <div className="w-1.5 h-3 border-r-2 border-t-2 border-Primary-Biru-SAI-Biru-SAI-950 rotate-45" />
              </div>
            </button>
          </div>
          
          <div className="self-stretch inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">Beyond Borders Journey</div>
            <div className="self-stretch justify-start text-neutral-600 text-lg font-normal font-formata leading-7">Our alumni are now shining on the world stage - this is the journey.</div>
            <div className="self-stretch justify-start text-neutral-400 text-lg font-normal font-formata leading-7">[Tabel foto - nama alumni - journey]<br/>Contoh:<br/>[Foto - Aisha Nurra Datau - Aktris Film]</div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
