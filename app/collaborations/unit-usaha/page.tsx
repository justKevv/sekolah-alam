import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import { client } from "@/lib/sanity/client";
import { PortableText } from "next-sanity";
import Image from "next/image";
import type { ComponentProps } from "react";

type PortableTextValue = NonNullable<ComponentProps<typeof PortableText>["value"]>;

type UnitUsaha = {
  _key: string;
  name?: string;
  image?: {
    url?: string;
    alt?: string;
  };
};

type UnitUsahaContent = {
  description?: PortableTextValue;
  units?: UnitUsaha[];
};

const UNIT_USAHA_QUERY = `*[_type == "unitUsaha"][0]{
  description,
  units[]{
    _key,
    name,
    image {
      "url": asset->url,
      alt
    }
  }
}`;

const FALLBACK_IMAGE = "/empty-image.png";

export default async function Page() {
  const content = await client
    .withConfig({ useCdn: false })
    .fetch<UnitUsahaContent | null>(
      UNIT_USAHA_QUERY,
      {},
      { next: { revalidate: 0 } },
    );

  const units = content?.units ?? [];

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader
        title="Unit Usaha"
        textColor="text-[#04262A]"
        backgroundColor="bg-custom-pink-SAI-4"
        decorationColor="custom-pink-SAI-5"
      />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6 overflow-hidden">
          {content?.description && (
            <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-6 md:leading-7">
              <PortableText
                value={content.description}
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

          {units.length > 0 ? (
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {units.map((unit) => (
                <div
                  key={unit._key}
                  className="px-2.5 pt-2.5 pb-4 bg-white rounded-xl sm:rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1"
                >
                  <Image
                    width={262}
                    height={179}
                    src={unit.image?.url || FALLBACK_IMAGE}
                    alt={unit.image?.alt || unit.name || "Unit usaha"}
                    className="self-stretch w-full h-32 sm:h-40 md:h-44 rounded-lg object-cover"
                  />
                  {unit.name && (
                    <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
                      <div className="self-stretch justify-start text-neutral-700 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
                        {unit.name}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
              Belum ada unit usaha.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
