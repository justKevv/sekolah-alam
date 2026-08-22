import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import GalleryCarousel, {
  type GalleryImage,
} from "@/components/GalleryCarousel";
import { client } from "@/lib/sanity/client";
import { PortableText } from "next-sanity";
import type { ComponentProps } from "react";

type PortableTextValue = NonNullable<ComponentProps<typeof PortableText>["value"]>;

type GuruContent = {
  description?: PortableTextValue;
  gallery?: GalleryImage[];
};

const GURU_QUERY = `*[_type == "guruYangMenginspirasi" && _id == "guruContent"][0]{
  description,
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  }
}`;

export default async function Page() {
  const content = await client
    .withConfig({ useCdn: false })
    .fetch<GuruContent | null>(GURU_QUERY, {}, { next: { revalidate: 0 } });

  const description = content?.description ?? "";
  const gallery = content?.gallery ?? [];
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
          {description && (
            <div className="w-full text-neutral-600 text-base sm:text-lg font-normal font-formata leading-7">
              <PortableText
                value={description}
                components={{
                  block: {
                    normal: ({ children }) => (
                      <p className="mb-6 last:mb-0">{children}</p>
                    ),
                  },
                }}
              />
            </div>
          )}

          {gallery.length > 0 && <GalleryCarousel images={gallery} />}
        </div>
      </div>

      <Footer />
    </div>
  );
}
