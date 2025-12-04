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

      <div className="w-full flex px-40 justify-center items-start">
        <div className="w-full max-w-fit px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 pt-10 pb-20 flex flex-col justify-start items-start gap-6">
          <div className="w-full text-neutral-600 text-base sm:text-lg font-normal font-formata leading-relaxed">
            Di Sekolah Alam Indonesia (SAI), kami percaya bahwa pendidikan adalah perjalanan bersama yang melibatkan banyak pihak. Sahabat SAI adalah komunitas luar biasa yang terdiri dari individu, lembaga, instansi, dan perusahaan yang dengan tulus mendukung dan berkontribusi dalam seluruh aktivitas kami.
            <br/><br/>
            Mereka adalah mitra sejati yang membantu mewujudkan visi kami untuk menciptakan lingkungan belajar yang natural, inklusif, dan inspiratif bagi setiap anak. Dukungan dari Sahabat SAI memungkinkan kami mengembangkan program pembelajaran yang inovatif, memperkaya fasilitas, serta menyelenggarakan berbagai kegiatan yang mendukung tumbuh kembang siswa secara optimal.
            <br/><br/>
            Kami sangat berterima kasih atas kepercayaan dan komitmen mereka dalam mendukung pendidikan yang berorientasi pada pengembangan karakter, kreativitas, dan kecintaan terhadap alam. Dengan sinergi ini, kami semakin yakin bahwa bersama-sama kita dapat mencetak generasi penerus yang cerdas, mandiri, dan peduli lingkungan.
            <br/><br/>
            Terima kasih, Sahabat SAI, karena telah menjadi bagian penting dari perjalanan kami. Bersama, kita membangun masa depan yang lebih baik
          </div>

          <div className="w-full pt-6 relative flex flex-col justify-center items-start gap-4 md:gap-6">
            <Image width={1462} height={1012}
              className="w-full h-auto max-h-[644px] rounded-2xl object-cover"
              src="/sahabat-sai.png"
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
          <div className="w-full sm:px-6 md:px-8 lg:px-16 xl:px-20 pt-6 pb-16 flex flex-col justify-center items-center gap-8 md:gap-16">
            <div className="w-full text-neutral-600 text-2xl md:text-3xl font-medium font-formata leading-8 text-start">Partner Kami</div>
            <div className="w-full flex flex-col sm:flex-row justify-between items-center flex-wrap gap-6 md:gap-8">
              <Image width={400} height={140} className="w-56 sm:w-64 md:w-80 h-auto" src="/antam.png" alt="Partner 1" />
              <Image width={1280} height={374} className="w-56 sm:w-64 md:w-80 h-auto" src="/mandiri.png" alt="Partner 2" />
              <Image width={329} height={93} className="w-56 sm:w-64 md:w-80 h-auto" src="/emob.png" alt="Partner 3" />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
