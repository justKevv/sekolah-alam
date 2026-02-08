import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Guru yang Menginspirasi"
        backgroundColor="bg-custom-purple-2"
        decorationColor="custom-purple-3"
      />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
          <div className="w-full justify-start text-neutral-600 text-base sm:text-lg font-normal font-formata leading-7">
            Di Sekolah Alam Indonesia, kami meyakini bahwa peran orang tua
            sangat penting dalam mendukung proses belajar anak-anak. Komunitas
            SAI dirancang sebagai ruang bagi orang tua siswa untuk berperan
            aktif melalui berbagai kegiatan yang beragam dan bermakna.
            <br />
            <br />
            Mulai dari kegiatan olahraga bersama yang mempererat kebersamaan
            antar anggota komunitas, hingga latihan musik yang mengasah
            kreativitas dan membangun kerja sama. Tidak ketinggalan, aktivitas
            berkebun dan eksplorasi alam yang melibatkan orang tua dan anak-anak
            secara langsung, memperkuat ikatan keluarga sekaligus menumbuhkan
            kepedulian terhadap lingkungan.
            <br />
            <br />
            Setiap kegiatan di komunitas SAI menjadi sarana bagi orang tua untuk
            berkontribusi, belajar, dan tumbuh bersama, sekaligus memperkuat
            hubungan antar anggota komunitas. Dengan dukungan penuh dari guru,
            orang tua, dan seluruh komunitas, kegiatan-kegiatan ini menjadi
            momen berharga yang membangun rasa saling percaya dan semangat
            kebersamaan.
            <br />
            <br />
            Bersama komunitas SAI, orang tua mendapatkan ruang yang inspiratif
            dan inklusif untuk berperan aktif dalam mendukung perkembangan anak
            serta membentuk lingkungan belajar yang positif dan menyenangkan.
          </div>

          <div className="w-full pt-6 relative flex flex-col justify-center items-center gap-6">
            <Image
              width={972}
              height={484}
              alt="guru1"
              className="w-full h-auto max-h-[644px] rounded-2xl object-cover"
              src="/guru1.png"
            />

            <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
              <Image
                width={1944}
                height={1192}
                alt="guru2"
                className="w-full h-40 sm:h-44 rounded-2xl object-cover"
                src="/guru2.png"
              />
              <Image
                width={1668}
                height={1016}
                alt="guru3"
                className="w-full h-40 sm:h-44 rounded-2xl object-cover"
                src="/guru3.png"
              />
              <Image
                width={1920}
                height={1440}
                alt="guru4"
                className="w-full h-40 sm:h-44 rounded-2xl object-cover"
                src="/guru4.png"
              />
              <Image
                width={1920}
                height={1440}
                alt="guru5"
                className="w-full h-40 sm:h-44 rounded-2xl object-cover"
                src="/guru5.png"
              />
            </div>

            <button
              data-dot="false"
              data-hierarchy="Primary"
              data-icon-leading="false"
              data-icon-trailing="true"
              data-icon="Only"
              data-size="2xl"
              data-state="Default"
              data-variant="Link"
              className="size-8 absolute -left-4 sm:-left-12 top-1/2 -translate-y-1/2 bg-white/70 rounded-3xl inline-flex justify-center items-center hover:bg-white transition-colors"
            >
              <div className="size-6 relative overflow-hidden flex justify-center items-center">
                <div className="w-1.5 h-3 outline outline-2 outline-offset-[-1px] outline-Primary-Biru-SAI-Biru-SAI-950" />
              </div>
            </button>

            <button
              data-dot="false"
              data-hierarchy="Primary"
              data-icon-leading="false"
              data-icon-trailing="true"
              data-icon="Only"
              data-size="2xl"
              data-state="Default"
              data-variant="Link"
              className="size-8 absolute -left-4 sm:-left-12 top-1/2 -translate-y-1/2 bg-white/70 rounded-3xl inline-flex justify-center items-center hover:bg-white transition-colors"
            >
              <div className="size-6 relative overflow-hidden flex justify-center items-center">
                <div className="w-1.5 h-3 outline outline-2 outline-offset-[-1px] outline-Primary-Biru-SAI-Biru-SAI-950" />
              </div>
            </button>

            <button
              data-dot="false"
              data-hierarchy="Primary"
              data-icon-leading="false"
              data-icon-trailing="true"
              data-icon="Only"
              data-size="2xl"
              data-state="Default"
              data-variant="Link"
              className="size-8 absolute -right-4 sm:-right-12 top-1/2 -translate-y-1/2 bg-white/70 rounded-3xl inline-flex justify-center items-center hover:bg-white transition-colors"
            >
              <div className="size-6 relative overflow-hidden flex justify-center items-center">
                <div className="w-1.5 h-3 outline outline-2 outline-offset-[-1px] outline-Primary-Biru-SAI-Biru-SAI-950" />
              </div>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
