import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import { client } from "@/lib/sanity/client";
import KegiatanContent, {
  type KegiatanContentData,
} from "@/components/KegiatanContent";

const KEGIATAN_QUERY = `*[_type == "kegiatan"][0]{
  "yangAkanDatang": yangAkanDatang{
    "images": images[]{
      "url": asset->url,
      alt
    }
  },
  "kegiatanTerlaksana": kegiatanTerlaksana[]{
    _key,
    dateAdded,
    title,
    description,
    "images": images[]{
      "url": asset->url,
      alt
    }
  }
}`;

export default async function Page() {
  const content = await client
    .withConfig({ useCdn: false })
    .fetch<KegiatanContentData | null>(
      KEGIATAN_QUERY,
      {},
      { next: { revalidate: 0 } },
    );

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Kegiatan"
        backgroundColor="bg-custom-biru-SAI-700"
        decorationColor="custom-biru-SAI-600"
      />

      <KegiatanContent content={content} />

      <Footer />
    </div>
  );
}
