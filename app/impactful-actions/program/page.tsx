"use client";

import { JSX, useState } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";

const menuItems = [
  { id: "conservation", label: "Conservation" },
  { id: "livein", label: "Live In" },
  { id: "project", label: "Project" },
  { id: "ayahbercerita", label: "Ayah Bercerita" },
  { id: "seharibersamaayah", label: "Sehari Bersama Ayah" },
  { id: "research", label: "Research" },
  { id: "outing", label: "Outing" },
  { id: "otfa", label: "OTFA" },
  { id: "businessincubation", label: "Business Incubation" },
  { id: "internship", label: "Internship" },
];

// Content for each section
const sectionContent: Record<string, JSX.Element> = {
  conservation: (
    <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
      <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
        Program Konservasi: Menanam Pohon, Menghidupkan Harapan
      </div>
      <div className="self-stretch justify-start text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
        Bagi kami di Sekolah Alam Indonesia, mencintai alam bukan sekadar materi
        pelajaran, tapi adalah sikap hidup. Konservasi bukan hanya aksi
        menyelamatkan lingkungan, tapi juga jalan untuk menjalankan amanah
        sebagai Khalifah fil Ardh.
        <br />
        <br />
        Lewat Program Konservasi, kami mengajak siswa tidak hanya memahami, tapi
        mengalami langsung bagaimana menanam, menjaga, memulihkan, dan mencintai
        bumi ini. Salah satu bentuk nyata dari program ini adalah restorasi 200
        hektar lahan pasca kebakaran di Taman Nasional Way Kambas, sebuah
        ikhtiar panjang yang melibatkan siswa, guru, komunitas lokal, dan mitra
        konservasi. Di tanah yang dulu hangus terbakar, kami menanam pohon-pohon
        harapan, satu demi satu, dengan doa dan kesungguhan. Program konservasi
        yang kami ambil dengan kerjasama dan beberapa.
        <br />
        <br />
        Namun Way Kambas hanyalah satu dari banyak aksi konservasi yang telah
        kami beri. Ada Taman Nasional Meru Betiri dengan restorasi pandan laut
        dan spesies penyunya, Taman Nasional Kepulauan Seribu dengan terumbu
        karang dan mangrove-nya, Taman Nasional Komodo dengan spesies komodo dan
        eco tourism yang kami berikan disana, dan banyak titik konservasi
        lainnya.
        <br />
        Setiap kegiatan konservasi dirancang tidak hanya sebagai aksi ekologis,
        tapi juga sebagai pengalaman spiritual dan sosial dimana anak-anak
        diajak merasakan sendiri kerapuhan ekosistem dan ketangguhan alam,
        mereka berinteraksi dengan masyarakat penjaga alam dan menyelami
        kearifan lokal, mereka belajar bahwa menjaga lingkungan adalah bentuk
        ibadah, dan kerusakan alam harus segera dihentikan.
        <br />
        Lebih dari sekadar program, konservasi bagi kami adalah gerakan
        pendidikan untuk menumbuhkan kesadaran ekologis yang mendalam. Bahwa
        keberadaan manusia di bumi ini bukan untuk menguasai, tapi untuk
        menjaga. Bukan untuk mengeksploitasi, tapi untuk merawat.
        <br />
        <br />
        Karena kami yakin, masa depan bumi bergantung pada anak-anak hari
        ini—dan tugas kita adalah membekali mereka bukan hanya dengan ilmu,
        tetapi juga dengan cinta.
      </div>
      <div className="w-full pt-3 sm:pt-4 md:pt-6 relative flex flex-col justify-center items-start gap-3 sm:gap-4 md:gap-6">
        <Image
          width={1083}
          height={1920}
          alt="Gallery Image"
          className="w-full h-auto max-h-[400px] sm:max-h-[500px] md:max-h-[644px] rounded-lg sm:rounded-xl md:rounded-2xl object-cover"
          src="/program-conservation-1.png"
        />
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          <Image
            width={1024}
            height={585}
            alt="Gallery Image"
            className="w-full h-20 sm:h-28 md:h-40 lg:h-44 rounded-lg sm:rounded-xl md:rounded-2xl object-cover"
            src="/program-conservation-2.png"
          />
          <Image
            width={1024}
            height={585}
            alt="Gallery Image"
            className="w-full h-20 sm:h-28 md:h-40 lg:h-44 rounded-lg sm:rounded-xl md:rounded-2xl object-cover"
            src="/program-conservation-3.png"
          />
          <Image
            width={1024}
            height={585}
            alt="Gallery Image"
            className="w-full h-20 sm:h-28 md:h-40 lg:h-44 rounded-lg sm:rounded-xl md:rounded-2xl object-cover"
            src="/program-conservation-4.png"
          />
          <Image
            width={1024}
            height={585}
            alt="Gallery Image"
            className="w-full h-20 sm:h-28 md:h-40 lg:h-44 rounded-lg sm:rounded-xl md:rounded-2xl object-cover"
            src="/program-conservation-4.png"
          />
        </div>

        {/* Navigation Buttons */}
        <button
          aria-label="Previous image"
          className="absolute left-0.5 sm:left-1 md:left-0 top-1/2 -translate-y-1/2 size-6 sm:size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
        >
          <div className="size-4 sm:size-5 md:size-6 flex items-center justify-center">
            <div className="w-1 h-2 sm:w-1.5 sm:h-3 border-l-2 border-b-2 border-slate-900 rotate-45" />
          </div>
        </button>

        <button
          aria-label="Next image"
          className="absolute right-0.5 sm:right-1 md:right-0 top-1/2 -translate-y-1/2 size-6 sm:size-8 md:size-10 bg-white/70 hover:bg-white/90 rounded-full flex justify-center items-center transition-all shadow-lg"
        >
          <div className="size-4 sm:size-5 md:size-6 flex items-center justify-center">
            <div className="w-1 h-2 sm:w-1.5 sm:h-3 border-r-2 border-t-2 border-slate-900 rotate-45" />
          </div>
        </button>
      </div>
    </div>
  ),
  livein: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  project: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  ayahbercerita: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  seharibersamaayah: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  research: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  outing: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  otfa: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  businessincubation: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
  internship: (
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Waiting...
      </div>
    </div>
  ),
};

export default function Page() {
  const [activeSection, setActiveSection] = useState("conservation");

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

      <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row justify-center pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
          {/* Sidebar Menu - Responsive */}
          <div className="px-4 sm:px-6 pb-6 sm:pb-8 md:pl-10 md:pr-15 md:pb-0">
            <div className="w-full lg:w-52 px-3 sm:px-4 py-4 sm:py-5 md:py-6 bg-[#E6F5FF] rounded-xl sm:rounded-2xl flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full p-2 sm:p-3 rounded-lg inline-flex justify-start items-center gap-2 sm:gap-2.5 transition-colors cursor-pointer hover:bg-custom-biru-SAI-400/20 ${
                      activeSection === item.id
                        ? "bg-custom-biru-SAI-400"
                        : "bg-transparent"
                    }`}
                  >
                    <div
                      className={`flex-1 text-left text-xs sm:text-sm md:text-base font-formata leading-4 sm:leading-5 ${
                        activeSection === item.id
                          ? "text-custom-biru-SAI-950 font-medium"
                          : "text-stone-500 font-normal"
                      }`}
                    >
                      {item.label}
                    </div>
                    {activeSection === item.id && (
                      <div data-svg-wrapper className="relative shrink-0">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_40000001_1108)">
                            <path
                              d="M3.84961 0.5L9.99961 6.65C10.0474 6.69489 10.0856 6.74911 10.1116 6.80931C10.1377 6.8695 10.1511 6.9344 10.1511 7C10.1511 7.0656 10.1377 7.1305 10.1116 7.19069C10.0856 7.25089 10.0474 7.30511 9.99961 7.35L3.84961 13.5"
                              stroke="#000001"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_40000001_1108">
                              <rect width="14" height="14" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area - Responsive */}
          <div className="px-4 sm:px-6 md:pr-20 w-full lg:flex-1">
            <div className="flex flex-col justify-start items-start">
              <div className="text-neutral-400 text-xs sm:text-sm md:text-base lg:text-lg font-medium font-formata leading-5 sm:leading-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                {menuItems.find((item) => item.id === activeSection)?.label}
              </div>

              {sectionContent[activeSection]}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}