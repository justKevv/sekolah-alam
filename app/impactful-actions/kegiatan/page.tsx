import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Kegiatan"
        backgroundColor="bg-custom-biru-SAI-700"
        decorationColor="custom-biru-SAI-600"
      />

      <Footer showNavigation={false} />
    </div>

  )
}
