import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";

export default function FundamentalConceptPage() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader title="Fundamental Concept" />

      <Footer />
    </div>
  );
}
