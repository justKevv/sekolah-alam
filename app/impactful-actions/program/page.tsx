import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Program"
        backgroundColor="bg-custom-biru-SAI-500"
        decorationColor="custom-biru-SAI-400"
      />

      <Footer showNavigation={false} />
    </div>

  )
}
