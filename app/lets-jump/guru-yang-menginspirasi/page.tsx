import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import GalleryCarousel, {
  type GalleryImage,
} from "@/components/GalleryCarousel";
import { client } from "@/lib/sanity/client";

type GuruContent = {
  description?: string;
  gallery?: GalleryImage[];
};

const GURU_QUERY = `*[_type == "guruYangMenginspirasi"][0]{
  "description": pt::text(description),
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  }
}`;

const fallbackDescription = `Di Sekolah Alam Indonesia, kami meyakini bahwa peran orang tua sangat penting dalam mendukung proses belajar anak-anak. Komunitas SAI dirancang sebagai ruang bagi orang tua siswa untuk berperan aktif melalui berbagai kegiatan yang beragam dan bermakna.

Mulai dari kegiatan olahraga bersama yang mempererat kebersamaan antar anggota komunitas, hingga latihan musik yang mengasah kreativitas dan membangun kerja sama. Tidak ketinggalan, aktivitas berkebun dan eksplorasi alam yang melibatkan orang tua dan anak-anak secara langsung, memperkuat ikatan keluarga sekaligus menumbuhkan kepedulian terhadap lingkungan.

Setiap kegiatan di komunitas SAI menjadi sarana bagi orang tua untuk berkontribusi, belajar, dan tumbuh bersama, sekaligus memperkuat hubungan antar anggota komunitas. Dengan dukungan penuh dari guru, orang tua, dan seluruh komunitas, kegiatan-kegiatan ini menjadi momen berharga yang membangun rasa saling percaya dan semangat kebersamaan.

Bersama komunitas SAI, orang tua mendapatkan ruang yang inspiratif dan inklusif untuk berperan aktif dalam mendukung perkembangan anak serta membentuk lingkungan belajar yang positif dan menyenangkan.`;

const fallbackGallery: GalleryImage[] = [
  { url: "/guru1.png", alt: "Guru yang menginspirasi" },
  { url: "/guru2.png", alt: "Guru yang menginspirasi" },
  { url: "/guru3.png", alt: "Guru yang menginspirasi" },
  { url: "/guru4.png", alt: "Guru yang menginspirasi" },
  { url: "/guru5.png", alt: "Guru yang menginspirasi" },
];

export default async function Page() {
  const content = await client.fetch<GuruContent | null>(
    GURU_QUERY,
    {},
    { next: { revalidate: 60 } },
  );

  const description = content?.description || fallbackDescription;
  const gallery = content?.gallery?.length ? content.gallery : fallbackGallery;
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
            {description.split(/\n+/).map((paragraph) => (
              <p key={paragraph} className="mb-6 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>

          <GalleryCarousel images={gallery} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
