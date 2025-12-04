import { type SanityDocument } from "next-sanity";
import { client } from "@/lib/sanity/client";
import { NextResponse } from "next/server";

export async function GET() {
  const FEATURED_QUERY = `*[_type == "featured"][0]{
    featuredPosts[]->{
      _type,
      title,
      publishedAt,
      body,
      "imageUrl": image.asset->url
    }
  }`;
  const options = { next: { revalidate: 3600 } };

  const homepage = await client.fetch<{ featuredPosts: SanityDocument[] }>(
    FEATURED_QUERY,
    {},
    options,
  );
  const featuredPosts = homepage?.featuredPosts || [];

  return NextResponse.json(homepage);
}
