import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import { client } from "@/lib/sanity/client";
import Image from "next/image";
import Link from "next/link";
import slugify from "slugify";

type KaryaPost = {
  _id: string;
  title?: string;
  dateAdded?: string;
  description?: unknown;
  imageUrl?: string;
  imageAlt?: string;
  karyas?: Array<{
    title?: string;
    link?: string;
  }>;
};

const KARYA_QUERY = `*[_type == "karya"] | order(dateAdded desc, _createdAt desc){
  _id,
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

function formatDateTime(value?: string) {
  if (!value) return "";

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

const FALLBACK_IMAGE = "/empty-image.png";

export default async function Page() {
  const posts = await client
    .withConfig({ useCdn: false })
    .fetch<KaryaPost[]>(KARYA_QUERY, {}, { next: { revalidate: 0 } });

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Karya"
        textColor="text-custom-biru-SAI-950"
        backgroundColor="bg-custom-biru-SAI-300"
        decorationColor="custom-biru-SAI-400"
      />

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 inline-flex flex-col justify-center items-start gap-4 sm:gap-5 md:gap-6">
          {posts.length > 0 ? (
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
              {posts.map((post) => {
                const title = post.title || "Untitled karya";
                const href = `/impactful-actions/karya/${slugify(title, { lower: true })}`;

                return (
                  <Link
                    key={post._id}
                    href={href}
                    className="w-full h-80 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline-1 -outline-offset-1 outline-stone-300 hover:outline-custom-biru-SAI-400 transition-all inline-flex flex-col justify-start items-start gap-1"
                  >
                    <Image
                      width={262}
                      height={179}
                      src={post.imageUrl || FALLBACK_IMAGE}
                      alt={post.imageAlt || title}
                      className="w-full h-44 rounded-lg object-cover"
                    />
                    <div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
                      <div className="w-full text-neutral-700 text-base sm:text-lg font-medium font-formata leading-5 sm:leading-6 line-clamp-2">
                        {title}
                      </div>
                      {post.dateAdded && (
                        <div className="text-neutral-700 text-xs sm:text-sm font-normal font-formata leading-5">
                          {formatDateTime(post.dateAdded)}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
              Belum ada karya.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
