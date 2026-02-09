import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Footer from "@/components/footer";
import Link from "next/link";

export default function FundamentalConceptPage() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        opacity={40}
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <PageHeader
        title="Quality Standard"
        textColor="text-custom-hijau-SAI-800"
        backgroundColor="bg-custom-hijau-SAI-200"
        decorationColor="custom-hijau-SAI-400"
      />

      <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-20 flex justify-center items-center gap-6 sm:gap-8 md:gap-14">
        <div className="max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
          <div className="flex-1 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
            <div className="self-stretch text-neutral-400 text-base sm:text-lg font-medium font-formata leading-6">
              Konsep Dasar
            </div>
            <div className="self-stretch text-neutral-600 text-xl sm:text-2xl md:text-3xl font-medium font-formata leading-7 sm:leading-8">
              Standar Kualitas Sekolah (SKS)
            </div>
            <div className="self-stretch text-neutral-600 text-sm sm:text-base md:text-lg font-formata leading-6 sm:leading-7">
              <span className="font-medium">What</span>
              <br />
              Standar kualitas sekolah adalah sebuah peta jalan untuk menjadikan
              unit-unit Sekolah Alam Indonesia menjadi Center of Excellence in
              Education System yang terdiri dari 6 standar, yaitu:
              <br />
              <br />
              1. Standar pendidikan;
              <br />
              2. Standar pengembangan manusia;
              <br />
              3. Standar keuangan;
              <br />
              4. Standar komunitas;
              <br />
              5. Standar aset;
              <br />
              6. Standar keselamatan, kesehatan dan lingkungan.
              <br />
              <br />
              Setiap standar kualitas sekolah dinilai berdasarkan 4 level of
              excellence, yaitu:
              <br />
              <br />
              1. Underdeveloped;
              <br />
              2. Survive & sporadic;
              <br />
              3. Effective & documented;
              <br />
              4. Continuous improvement & extended impact.
              <br />
              <br />
              <span className="font-medium">Why</span>
              <br />
              Dengan adanya standar kualitas sekolah, harapannya setiap unit
              Sekolah Alam Indonesia dapat menentukan posisinya saat ini dan
              tahu dengan pasti kemana arah menuju Global Center of Excellence
              in Education System.
              <br />
              <br />
              <span className="font-medium">Where & Who</span>
              <br />
              Standar kualitas sekolah adalah dokumen yang dikembangkan oleh
              fungsi strategis untuk diterapkan oleh unit Sekolah Alam Indonesia
              dan akan dikontrol oleh fungsi strategis melalui dashboard (google
              drive):{" "}
              <Link
                href={"mailto:sekolahalamindonesia.globaledu@gmail.com"}
                className="underline"
              >
                sekolahalamindonesia.globaledu@gmail.com
              </Link>
              <br />
              <br />
              <span className="font-medium">When</span>
              <br />
              Standar kualitas sekolah ini akan mulai diterapkan di seluruh unit
              sekolah alam indonesia dengan secara bertahap mulai 1 Agustus 2023
              dengan melakukan studi baseline di setiap unit Sekolah Alam
              Indonesia.
              <br />
              <br />
              <span className="font-medium">How</span>
              <br />
              Setiap unit Sekolah Alam Indonesia perlu terus melakukan asesmen
              capaian sekolahnya dan disertai dengan bukti yang otentik. Sebagai
              awalan, setiap unit Sekolah Alam Indonesia akan melakukan studi
              baseline untuk menentukan posisi awal setiap unit sekolah saat
              ini. Hasil penilaian ini yang kemudian akan jadi dasar Rencana
              Komprehensif Sekolah (RKS) ke depan.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
