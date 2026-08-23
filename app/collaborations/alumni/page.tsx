import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Image from "next/image";
import PageHeader from "@/components/page-header/PageHeader";
import GalleryCarousel, {
  type GalleryImage,
} from "@/components/GalleryCarousel";
import { client } from "@/lib/sanity/client";
import { PortableText } from "next-sanity";
import type { ComponentProps } from "react";

type PortableTextValue = NonNullable<ComponentProps<typeof PortableText>["value"]>;

type AlumniPerson = {
  name: string;
  journey: string;
  image?: {
    url?: string;
    alt?: string;
  };
};

type AlumniContent = {
  description?: PortableTextValue;
  gallery?: GalleryImage[];
  alumni?: AlumniPerson[];
};

const ALUMNI_QUERY = `*[_type == "alumni"][0]{
  description,
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  },
  alumni[]{
    name,
    journey,
    image {
      "url": asset->url,
      alt
    }
  }
}`;

function EmptyUserImage() {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="No profile image"
      className="absolute inset-0 h-full w-full p-3 text-stone-400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="22" r="10" fill="currentColor" />
      <path
        d="M13 56c1.7-10.2 9.2-16 19-16s17.3 5.8 19 16"
        fill="currentColor"
      />
    </svg>
  );
}

export default async function Page() {
  const content = await client
    .withConfig({ useCdn: false })
    .fetch<AlumniContent | null>(ALUMNI_QUERY, {}, { next: { revalidate: 0 } });

  const description = content?.description;
  const gallery = content?.gallery ?? [];
  const alumni = content?.alumni ?? [];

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
          {description && (
            <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-7">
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
                    <div className="size-16 relative bg-stone-200 rounded-full overflow-hidden flex-shrink-0">
                      {person.image?.url ? (
                        <Image
                          src={person.image.url}
                          alt={person.image.alt || `${person.name} profile photo`}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <EmptyUserImage />
                      )}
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
                    <div className="size-16 sm:size-20 relative bg-stone-200 rounded-full overflow-hidden flex-shrink-0">
                      {person.image?.url ? (
                        <Image
                          src={person.image.url}
                          alt={person.image.alt || `${person.name} profile photo`}
                          fill
                          sizes="(min-width: 640px) 80px, 64px"
                          className="object-cover"
                        />
                      ) : (
                        <EmptyUserImage />
                      )}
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