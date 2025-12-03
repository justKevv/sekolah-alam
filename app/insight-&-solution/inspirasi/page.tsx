import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";
import { type SanityDocument } from "next-sanity";

import { client } from "@/lib/sanity/client";
import InspirationContent from "./inspiration-content";

const NEWS_QUERY = `*[_type == "berita"] | order(publishedAt desc){
  title,
  publishedAt,
  body,
  "imageUrl": image.asset->url
}`;

const ARTICLE_QUERY = `*[_type == "artikel"] | order(publishedAt desc){
  title,
  publishedAt,
  body,
  "imageUrl": image.asset->url
}`;

const OPINION_QUERY = `*[_type == "opini"] | order(publishedAt desc){
  title,
  publishedAt,
  body,
  "imageUrl": image.asset->url
}`;

const BLOG_QUERY = `*[_type == "blog"] | order(publishedAt desc){
  title,
  publishedAt,
  body,
  "imageUrl": image.asset->url
}`;

export default async function Page() {
  const options = { next: { revalidate: 3600 } };

  const news = await client.fetch<SanityDocument[]>(NEWS_QUERY, {}, options);
  const article = await client.fetch<SanityDocument[]>(
    ARTICLE_QUERY,
    {},
    options,
  );
  const opinion = await client.fetch<SanityDocument[]>(
    OPINION_QUERY,
    {},
    options,
  );
  const blog = await client.fetch<SanityDocument[]>(BLOG_QUERY, {}, options);

  const articlesByCategory = {
    Berita: news.map((item) => ({
      title: item.title,
      date: new Date(item.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: item.imageUrl || "https://placehold.co/262x179",
      body: item.body,
    })),
    Artikel: article.map((item) => ({
      title: item.title,
      date: new Date(item.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: item.imageUrl || "https://placehold.co/262x179",
      body: item.body,
    })),
    Opini: opinion.map((item) => ({
      title: item.title,
      date: new Date(item.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: item.imageUrl || "https://placehold.co/262x179",
      body: item.body,
    })),
    Blog: blog.map((item) => ({
      title: item.title,
      date: new Date(item.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: item.imageUrl || "https://placehold.co/262x179",
      body: item.body,
    })),
  };

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Inspirasi"
        backgroundColor="bg-custom-jingga-SAI-500"
        decorationColor="custom-jingga-SAI-400"
      />

      <InspirationContent articlesByCategory={articlesByCategory} />

      <Footer />
    </div>
  );
}
