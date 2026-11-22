import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Navbar from "#/components/sai/Navbar";
import HomeCardsSection, {
  type FeaturedPost,
} from "#/components/sai/homepage/HomeCardsSection";
import ScrollBackground, {
  type ScrollBackgroundSection,
} from "#/components/sai/ScrollBackground";
import { MainVideo } from "#/components/sai/homepage/MainVideo";
import { sanityClient } from "#/lib/sanity/client";
import { articleSlug } from "#/lib/slugify";
import { SecondSection } from "#/components/sai/homepage/SecondSection";
import { ThirdSection } from "#/components/sai/homepage/ThirdSection";
import FourthSections from "#/components/sai/homepage/FourthSections";
import { FifthSections } from "#/components/sai/homepage/FifthSections";
import { SixthSection } from "#/components/sai/homepage/SixthSection";
import { useScrollTriggerRefresh } from "#/hooks/useScrollTriggerRefresh";
import * as m from "#/paraglide/messages";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_QUERY = `*[_type == "featured"] | order(_updatedAt desc)[0]{
  "featuredPosts": featuredPosts[]->{
    _type,
    title,
    "imageUrl": image.asset->url + "?w=800&auto=format"
  },
  "communityImages": communityImage[]{
    "imageUrl": asset->url + "?w=800&auto=format"
  }
}`;

const PLACEHOLDER_IMAGE = "/coming-soon-placeholder.svg";
const SLOT_COUNT = 5;

const getFeaturedPosts = createServerFn({ method: "GET" }).handler(async () => {
  const featured = await sanityClient.fetch<{
    featuredPosts?: ({
      _type: string;
      title: string;
      imageUrl?: string;
    } | null)[];
    communityImages?: ({ imageUrl?: string } | null)[];
  } | null>(FEATURED_QUERY);

  const communityImages = (featured?.communityImages ?? [])
    .map((image) => image?.imageUrl)
    .filter((url): url is string => Boolean(url))
    .slice(0, SLOT_COUNT);

  const posts: FeaturedPost[] = (featured?.featuredPosts ?? [])
    .filter((post) => post !== null)
    .slice(0, SLOT_COUNT)
    .map((post) => ({
      title: post.title,
      image: post.imageUrl || PLACEHOLDER_IMAGE,
      type: post._type,
      slug: articleSlug(post.title),
    }));

  while (posts.length < SLOT_COUNT) {
    posts.push({
      title: m.home_coming_soon(),
      image: PLACEHOLDER_IMAGE,
      type: "default",
      slug: "#",
      isPlaceholder: true,
    });
  }

  return { posts, communityImages };
});

export const Route = createFileRoute("/_sai/")({
  loader: () => getFeaturedPosts(),
  head: () => ({
    meta: [{ title: "Sekolah Alam Indonesia" }],
    links: [
      {
        rel: "preload",
        href: "https://res.cloudinary.com/dcj08h5jm/video/upload/so_0/v1793685102/Energy-Of-Sekolah-SnapYT.App_wsinzf.jpg",
        as: "image",
        fetchPriority: "high",
      },
    ],
  }),
  component: HomePage,
});

const SCROLL_BACKGROUNDS: ScrollBackgroundSection[] = [
  {
    trigger: '[data-bg-section="hero"]',
    background: "#FFFFFF",
  },
  {
    trigger: '[data-bg-section="light-blue"]',
    background: "#AEF2F5",
    scrub: 1,
  },
  {
    trigger: '[data-bg-section="blue"]',
    background: "linear-gradient(to bottom, #2595FE 37%, #87E7F7 100%)",
    scrub: 1,
  },
  {
    trigger: '[data-bg-section="orange"]',
    background: "linear-gradient(to bottom, #DD8A0E 15%, #E1CC2F 70%)",
    scrub: 1,
  },
  {
    trigger: '[data-bg-section="green"]',
    background: "linear-gradient(to bottom, #BECC62 0%, #559031 68%)",
    scrub: 1,
  },
  {
    trigger: '[data-bg-section="brown"]',
    background: "linear-gradient(to bottom, #559031 0%, #BECC62 68%)",
    scrub: 1,
  },
  {
    trigger: '[data-bg-section="ocean"]',
    background: "#04262A",
    start: "top 80%",
    end: "top 20%",
    scrub: 1,
  },
];

function HomePage() {
  const { posts: featuredPosts, communityImages } = Route.useLoaderData();
  useScrollTriggerRefresh();

  return (
    <>
      <ScrollBackground sections={SCROLL_BACKGROUNDS} />
      <Navbar />

      <main className="flex flex-col items-center justify-center">
        <div data-bg-section="hero" className="w-full">
          <MainVideo />
        </div>
        <div data-bg-section="cards" className="w-full">
          <HomeCardsSection posts={featuredPosts} />
        </div>

        <div data-bg-section="cards" className="w-full h-50"></div>
        <SecondSection/>
        <ThirdSection/>
        <FourthSections/>
      
        <FifthSections/>

        <SixthSection communityImages={communityImages} />
      </main>
    </>
  );
}
