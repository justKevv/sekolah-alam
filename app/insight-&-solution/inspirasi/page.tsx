import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Inspirasi"
        backgroundColor="bg-custom-jingga-SAI-500"
        decorationColor="custom-jingga-SAI-400"
      />

      <Footer />
    </div>
  );
}
