import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Lokus SAI"
        backgroundColor="bg-custom-merah-SAI-3"
        decorationColor="custom-merah-SAI-4"
      />

      <div className="w-full flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
          <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-relaxed">
            Di Sekolah Alam Indonesia, kami meyakini bahwa peran orang tua sangat penting dalam mendukung proses belajar anak-anak. Komunitas SAI dirancang sebagai ruang bagi orang tua siswa untuk berperan aktif melalui berbagai kegiatan yang beragam dan bermakna.
            <br/><br/>
            Mulai dari kegiatan olahraga bersama yang mempererat kebersamaan antar anggota komunitas, hingga latihan musik yang mengasah kreativitas dan membangun kerja sama. Tidak ketinggalan, aktivitas berkebun dan eksplorasi alam yang melibatkan orang tua dan anak-anak secara langsung, memperkuat ikatan keluarga sekaligus menumbuhkan kepedulian terhadap lingkungan.
            <br/><br/>
            Setiap kegiatan di komunitas SAI menjadi sarana bagi orang tua untuk berkontribusi, belajar, dan tumbuh bersama, sekaligus memperkuat hubungan antar anggota komunitas. Dengan dukungan penuh dari guru, orang tua, dan seluruh komunitas, kegiatan-kegiatan ini menjadi momen berharga yang membangun rasa saling percaya dan semangat kebersamaan.
            <br/><br/>
            Bersama komunitas SAI, orang tua mendapatkan ruang yang inspiratif dan inklusif untuk berperan aktif dalam mendukung perkembangan anak serta membentuk lingkungan belajar yang positif dan menyenangkan.
          </div>

          <div className="w-full pt-4 sm:pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image width={1280} height={718}
              className="w-full h-auto max-h-[644px] rounded-lg sm:rounded-2xl object-cover"
              src="/lokus-sai.jpg"
              alt="Lokus SAI Main"
            />

            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-6">
              <Image width={1280} height={718} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="/lokus-sai.jpg" alt="Gallery 1" />
              <Image width={1600} height={1063} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="/lokus-sai-sm-2.jpg" alt="Gallery 2" />
              <Image width={1280} height={718} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="/lokus-sai-sm-3.jpg" alt="Gallery 3" />
              <Image width={1280} height={718} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="/lokus-sai-sm-4.jpg" alt="Gallery 4" />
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
        </div>
      </div>

      <Footer />
    </div>
  );
}
