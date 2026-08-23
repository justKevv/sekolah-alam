import ContentDetailLayout from "@/components/ContentDetailLayout";
import SpotifyEmbed from "@/components/SpotifyEmbed";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { client } from "@/lib/sanity/client";
import Image from "next/image";
import { PortableText } from "next-sanity";
import slugify from "slugify";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";

type PortableTextValue = NonNullable<
  ComponentProps<typeof PortableText>["value"]
>;

type KaryaPost = {
  title?: string;
  dateAdded?: string;
  description?: PortableTextValue;
  imageUrl?: string;
  imageAlt?: string;
  karyas?: Array<{
    title?: string;
    link?: string;
  }>;
};

const KARYA_DETAIL_QUERY = `*[_type == "karya"]{
  title,
  dateAdded,
  description,
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  karyas[]{
    title,
    link
  }
}`;

const FALLBACK_IMAGE = "/empty-image.png";

function formatDateTime(value?: string) {
  if (!value) return undefined;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const datePart = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  const timePart = `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;

  return `${datePart}, ${timePart}`;
}

type KaryaDetailPageProps = {
  params: Promise<{ slug: string[] }>;
};

export default async function Page({ params }: KaryaDetailPageProps) {
  const { slug: slugParts } = await params;
  const slug = slugParts.join("/");
  const posts = await client.fetch<KaryaPost[]>(
    KARYA_DETAIL_QUERY,
    {},
    { next: { revalidate: 0 } },
  );
  const post = posts.find(
    (item) => slugify(item.title || "untitled-karya", { lower: true }) === slug,
  );

  if (!post) notFound();

  const title = post.title || "Untitled karya";
  const description = post?.description;

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <ContentDetailLayout
        title={title}
        date={formatDateTime(post.dateAdded)}
        backLabel="Kembali ke daftar karya"
      >
        <div className="w-full flex flex-col gap-12">
          <div className="flex flex-row gap-6">
            <Image
              width={1600}
              height={1200}
              src={post.imageUrl || FALLBACK_IMAGE}
              alt={post.imageAlt || title}
              className="w-auto max-w-full h-auto max-h-[456px] object-contain rounded-lg"
            />
            {description && (
              <div className="w-full text-neutral-600 text-sm sm:text-base md:text-md font-normal font-formata leading-relaxed">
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
          </div>

          {post.karyas && post.karyas.length > 0 && (
            <div className="w-full flex flex-col gap-4 text-neutral-700 font-formata">
              {post.karyas.map((karya, index) => (
                <div
                  key={`${karya.title || "karya"}-${index}`}
                  className="flex flex-col gap-2"
                >
                  {karya.title && (
                    <p className="text-base sm:text-lg font-medium">
                      {index + 1}. {karya.title}
                    </p>
                  )}
                  {karya.link && <SpotifyEmbed link={karya.link} />}
                </div>
              ))}
            </div>
          )}
        </div>
      </ContentDetailLayout>

      <Footer />
    </div>
  );
}
