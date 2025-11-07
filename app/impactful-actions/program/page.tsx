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
    <div className="flex flex-col gap-6">
      <div className="text-neutral-600 text-xl lg:text-2xl font-medium font-formata leading-7">
        Program Konservasi: Menanam Pohon, Menghidupkan Harapan
      </div>
      <div className="self-stretch justify-start text-neutral-600 text-lg font-normal font-formata leading-7">
        Bagi kami di Sekolah Alam Indonesia, mencintai alam bukan sekadar materi
        pelajaran, tapi adalah sikap hidup. Konservasi bukan hanya aksi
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
      <div className="self-stretch pt-6 relative inline-flex flex-col justify-center items-start gap-6">
        <img
          className="self-stretch h-[644px] rounded-2xl"
          src="https://placehold.co/1013x644"
        />
        <div className="self-stretch inline-flex justify-start items-start gap-6">
          <img
            className="flex-1 h-44 rounded-2xl"
            src="https://placehold.co/235x172"
          />
          <img
            className="flex-1 h-44 rounded-2xl"
            src="https://placehold.co/235x172"
          />
          <img
            className="flex-1 h-44 rounded-2xl"
            src="https://placehold.co/235x172"
          />
          <img
            className="flex-1 h-44 rounded-2xl"
            src="https://placehold.co/235x172"
          />
        </div>
        <div
          data-dot="false"
          data-hierarchy="Primary"
          data-icon-leading="false"
          data-icon-trailing="true"
          data-icon="Only"
          data-size="2xl"
          data-state="Default"
          data-variant="Link"
          className="size-8 left-0 top-[766px] absolute bg-white/70 rounded-3xl inline-flex justify-start items-start"
        >
          <div className="flex-1 self-stretch rounded-2xl shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] flex justify-center items-center gap-2 overflow-hidden">
            <div data-svg-wrapper className="relative">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="var(--Primary-Biru-SAI-Biru-SAI-950, #07294A)"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
        <div
          data-dot="false"
          data-hierarchy="Primary"
          data-icon-leading="false"
          data-icon-trailing="true"
          data-icon="Only"
          data-size="2xl"
          data-state="Default"
          data-variant="Link"
          className="size-8 left-[981px] top-[766px] absolute bg-white/70 rounded-3xl inline-flex justify-start items-start"
        >
          <div className="flex-1 self-stretch rounded-lg shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] flex justify-center items-center gap-2 overflow-hidden">
            <div data-svg-wrapper className="relative">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 18L15 12L9 6"
                  stroke="var(--Primary-Biru-SAI-Biru-SAI-950, #07294A)"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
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
      <Navbar />

      <PageHeader
        title="Program"
        backgroundColor="bg-custom-biru-SAI-500"
        decorationColor="custom-biru-SAI-400"
      />

      <div className="w-full mx-auto px-60 pt-10 pb-20 flex justify-start items-start gap-14">
        <div className="w-52 px-2 py-6 bg-zinc-100 rounded-2xl inline-flex flex-col justify-start items-start gap-6">
          <div className="self-stretch flex flex-col justify-start items-start gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-48 p-2 rounded-lg inline-flex justify-start items-center gap-2.5 transition-colors cursor-pointer hover:bg-custom-biru-SAI-400/20 ${
                  activeSection === item.id
                    ? "bg-custom-biru-SAI-400"
                    : "bg-transparent"
                }`}
              >
                <div
                  className={`flex-1 text-left text-base font-formata leading-5 ${
                    activeSection === item.id
                      ? "text-custom-biru-SAI-950 font-medium"
                      : "text-stone-500 font-normal"
                  }`}
                >
                  {item.label}
                </div>
                {activeSection === item.id && (
                  <div data-svg-wrapper className="relative">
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

        <div className="flex-1 flex flex-col justify-start items-start">
          <div className="text-neutral-400 text-base lg:text-lg font-medium font-formata leading-6 mb-6">
            {menuItems.find((item) => item.id === activeSection)?.label}
          </div>

          {sectionContent[activeSection]}
        </div>
      </div>

      <Footer />
    </div>
  );
}
