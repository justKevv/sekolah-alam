import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import GalleryCarousel, {
  type GalleryImage,
} from "@/components/GalleryCarousel";
import { client } from "@/lib/sanity/client";
import { PortableText } from "next-sanity";
import Image from "next/image";
import type { ComponentProps } from "react";

type PortableTextValue = NonNullable<ComponentProps<typeof PortableText>["value"]>;

type Partner = {
  image?: {
    url?: string;
    alt?: string;
  };
};

type SahabatSaiContent = {
  description?: PortableTextValue;
  gallery?: GalleryImage[];
  partners?: Partner[];
};

const SAHABAT_SAI_QUERY = `*[_type == "sahabatSai"][0]{
  description,
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  },
  partners[]{
    image {
      "url": asset->url,
      alt
    }
  }
}`;

export default async function Page() {
  const content = await client
    .withConfig({ useCdn: false })
    .fetch<SahabatSaiContent | null>(SAHABAT_SAI_QUERY, {}, { next: { revalidate: 0 } });

  const description = content?.description;
  const gallery = content?.gallery?.filter((image) => image.url) ?? [];
  const partners = content?.partners?.filter((partner) => partner.image?.url) ?? [];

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
          {description && (
            <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-relaxed">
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

          {partners.length > 0 && (
            <div className="w-full pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 md:pb-16 flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-16">
              <div className="w-full text-neutral-600 text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium font-formata leading-7 sm:leading-8 text-start">
                Partner Kami
              </div>
              <div className="w-full flex flex-col sm:flex-row justify-center items-center flex-wrap gap-4 sm:gap-6 md:gap-8">
                {partners.map((partner, index) => (
                  <Image
                    key={`partner-${index}`}
                    width={400}
                    height={140}
                    className="w-40 sm:w-48 md:w-64 lg:w-80 h-auto object-contain"
                    src={partner.image!.url!}
                    alt={partner.image!.alt || `Partner ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
