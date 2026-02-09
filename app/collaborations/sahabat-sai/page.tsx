import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Sahabat SAI"
        backgroundColor="bg-custom-merah-SAI-5"
        decorationColor="custom-merah-SAI-4"
      />

      <div className="w-full flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
          <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-relaxed">
            Di Sekolah Alam Indonesia (SAI), kami percaya bahwa pendidikan adalah perjalanan bersama yang melibatkan banyak pihak. Sahabat SAI adalah komunitas luar biasa yang terdiri dari individu, lembaga, instansi, dan perusahaan yang dengan tulus mendukung dan berkontribusi dalam seluruh aktivitas kami.
            <br/><br/>
            Mereka adalah mitra sejati yang membantu mewujudkan visi kami untuk menciptakan lingkungan belajar yang natural, inklusif, dan inspiratif bagi setiap anak. Dukungan dari Sahabat SAI memungkinkan kami mengembangkan program pembelajaran yang inovatif, memperkaya fasilitas, serta menyelenggarakan berbagai kegiatan yang mendukung tumbuh kembang siswa secara optimal.
            <br/><br/>
            Kami sangat berterima kasih atas kepercayaan dan komitmen mereka dalam mendukung pendidikan yang berorientasi pada pengembangan karakter, kreativitas, dan kecintaan terhadap alam. Dengan sinergi ini, kami semakin yakin bahwa bersama-sama kita dapat mencetak generasi penerus yang cerdas, mandiri, dan peduli lingkungan.
            <br/><br/>
            Terima kasih, Sahabat SAI, karena telah menjadi bagian penting dari perjalanan kami. Bersama, kita membangun masa depan yang lebih baik
          </div>

          <div className="w-full pt-4 sm:pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image width={1462} height={1012}
              className="w-full h-auto max-h-[644px] rounded-lg sm:rounded-2xl object-cover"
              src="/sahabat-sai.png"
              alt="Lokus SAI Main"
            />

            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-6">
              <Image width={1024} height={585} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover object-top" src="/sahabat-sai-sm-1.png" alt="Gallery 1" />
              <Image width={1024} height={585} className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover object-top" src="/sahabat-sai.png" alt="Gallery 1" />
              <img className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 3" />
              <img className="w-full h-24 sm:h-32 md:h-44 rounded-lg sm:rounded-2xl object-cover" src="https://placehold.co/282x172" alt="Gallery 4" />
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
          <div className="w-full pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 md:pb-16 flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-16">
            <div className="w-full text-neutral-600 text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium font-formata leading-7 sm:leading-8 text-start">Partner Kami</div>
            <div className="w-full flex flex-col sm:flex-row justify-center items-center flex-wrap gap-4 sm:gap-6 md:gap-8">
              <Image width={400} height={140} className="w-40 sm:w-48 md:w-64 lg:w-80 h-auto" src="/antam.png" alt="Partner 1" />
              <Image width={1280} height={374} className="w-40 sm:w-48 md:w-64 lg:w-80 h-auto" src="/mandiri.png" alt="Partner 2" />
              <Image width={329} height={93} className="w-40 sm:w-48 md:w-64 lg:w-80 h-auto" src="/emob.png" alt="Partner 3" />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
