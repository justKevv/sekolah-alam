import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import { client } from "@/lib/sanity/client";
import ProgramContent, {
  type ProgramPost,
} from "../../../components/ProgramContent";

const PROGRAMS_QUERY = `*[_type == "program"] | order(_createdAt asc){
  _id,
  name,
  title,
  description,
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  }
}`;

export default async function Page() {
  const posts = await client
    .withConfig({ useCdn: false })
    .fetch<ProgramPost[]>(PROGRAMS_QUERY, {}, { next: { revalidate: 0 } });

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        opacity={40}
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader
        title="Program"
        backgroundColor="bg-custom-biru-SAI-500"
        decorationColor="custom-biru-SAI-400"
      />

      <ProgramContent posts={posts ?? []} />

      <Footer />
    </div>
  );
}
