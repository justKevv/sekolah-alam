"use client";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeaderCurriculum from "@/components/page-header/PageHeaderCurriculum";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function Page() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("kbtk");

  useEffect(() => {
    // First check if there's a saved tab in localStorage
    const savedTab = localStorage.getItem("selectedTab");
    if (savedTab) {
      setActiveTab(savedTab);
      localStorage.removeItem("selectedTab"); // Clear it after using
    }
    // Fallback to URL params if no localStorage value
    else {
      const tabParam = searchParams.get("tab");
      if (tabParam) {
        setActiveTab(tabParam);
      }
    }
  }, [searchParams]);

  return (
    <div>
      <Navbar />

      <PageHeaderCurriculum
        backgroundColor={
          activeTab === "kbtk"
            ? "bg-custom-jingga-SAI-400"
            : activeTab === "elementary"
              ? "bg-custom-hijau-SAI-450"
              : activeTab === "secondary"
                ? "bg-custom-biru-SAI-500"
                : activeTab === "saibless"
                  ? "bg-custom-merah-SAI"
                  : activeTab === "inclusive"
                    ? "bg-custom-pink-SAI"
                    : ""
        }
        decorationColor={
          activeTab === "kbtk"
            ? "custom-jingga-SAI-500"
            : activeTab === "elementary"
              ? "custom-hijau-SAI-600"
              : activeTab === "secondary"
                ? "custom-biru-SAI-600"
                : activeTab === "saibless"
                  ? "custom-merah-SAI-2"
                  : activeTab == "inclusive"
                    ? "custom-pink-SAI-2"
                    : ""
        }
      >
        {activeTab === "kbtk" && (
          <>
            <div className="w-[670px] inline-flex flex-col justify-start items-start z-10 gap-10 ml-48">
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-white text-7xl font-bold font-triplex leading-[114.84px]">
                  Kurikulum SAI KB TK
                </div>
                <div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
                  Tuntas Motorik dan Siap Belajar
                </div>
              </div>
              <div className="w-[588px] p-6 bg-white rounded-2xl outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
                <div className="flex-1 justify-start">
                  <span className="text-neutral-700 text-base font-normal font-formata leading-6">
                    Di Sekolah Alam Indonesia (SAI), masa usia dini dipandang
                    sebagai fase emas yang penuh potensi dan rasa ingin tahu.
                    Karena itu, pembelajaran di Kelompok Bermain dan Taman
                    Kanak-Kanak (KBTK) dirancang untuk merangsang seluruh aspek
                    perkembangan anak—fisik, emosi, sosial, dan
                    kognitif—melalui{" "}
                  </span>
                  <span className="text-neutral-700 text-base font-medium font-formata leading-5">
                    dunia bermain yang bermakna
                  </span>
                  <span className="text-neutral-700 text-base font-normal font-formata leading-6">
                    .<br />
                    <br />
                    Kami percaya bahwa{" "}
                  </span>
                  <span className="text-neutral-700 text-base font-medium font-formata leading-5">
                    “mainku bukan main-main”
                  </span>
                  <span className="text-neutral-700 text-base font-normal font-formata leading-6">
                    : setiap kegiatan bermain adalah ruang belajar, dan setiap
                    pengalaman adalah peluang tumbuh.
                  </span>
                </div>
              </div>
            </div>
            <div className="w-[668.31px] h-[654.86px] right-0 relative mt-100 mr-0">
              <Image
                width={80}
                height={96}
                alt="ki"
                unoptimized
                className="w-80 h-auto left-[365.14px] top-[5px] absolute origin-top-left rotate-[9.88deg] rounded-2xl border-[12px] border-white"
                src="/kbtk-header2.png"
              />
              <div className="size-64 left-[159px] top-0 absolute bg-custom-jingga-SAI-100 rounded-full" />
              <Image
                width={80}
                height={96}
                alt="8f=dfkjsh"
                unoptimized
                className="w-86 h-auto left-0 top-[231px] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
                src="/kbtk-header1.png"
              />
              <div
                data-svg-wrapper
                className="left-[202.57px] top-[48.44px] absolute"
              >
                <svg
                  width="169"
                  height="145"
                  viewBox="0 0 169 145"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.1411 93.1554C17.1411 93.1554 6.09477 87.7675 0.992926 100.082C-4.10731 112.394 11.6324 124.841 20.9864 126.356C30.3408 127.871 33.761 124.479 33.761 124.479C33.761 124.479 53.465 149.813 96.1295 142.947C138.794 136.083 155.469 82.3591 155.469 82.3591C155.469 82.3591 172.143 68.8664 167.624 54.2377C163.108 39.6049 151.239 46.1593 151.239 46.1593C151.239 46.1593 129.027 -15.4257 62.7092 3.67394C-3.60793 22.7695 17.1411 93.1554 17.1411 93.1554Z"
                    fill="#F79767"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[282.94px] top-[138.59px] absolute"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.56776 2.29807C1.56776 2.29807 10.833 -1.77297 13.0534 0.921611C15.2728 3.60893 9.04354 14.7799 3.5998 13.4336C-1.84504 12.0845 0.122523 2.87498 1.56776 2.29807Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[245.38px] top-[143.70px] absolute"
              >
                <svg
                  width="28"
                  height="11"
                  viewBox="0 0 28 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M27.7281 4.70292C27.8215 7.54003 21.6889 10.0427 14.0343 10.292C6.37683 10.5406 0.0941248 8.44322 0.000759283 5.60611C-0.0900332 2.7706 6.04113 0.269107 13.697 0.020013C21.3545 -0.228581 27.6373 1.86468 27.7281 4.70292Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[305.76px] top-[128.58px] absolute"
              >
                <svg
                  width="28"
                  height="12"
                  viewBox="0 0 28 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M27.0644 2.75464C27.7097 5.51672 22.1886 9.17347 14.7289 10.918C7.27022 12.6653 0.699467 11.8439 0.0515144 9.08155C-0.593477 6.31678 4.92906 2.66255 12.3873 0.915533C19.8457 -0.829089 26.4167 -0.00630494 27.0644 2.75464Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[254.83px] top-[130.25px] absolute"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.1861 6.1392C10.8914 9.22041 8.15315 11.4803 5.07363 11.1857C1.99006 10.8908 -0.2688 8.15297 0.0259111 5.07176C0.320816 1.98852 3.05747 -0.269075 6.14104 0.0258617C9.22057 0.320411 11.481 3.05597 11.1861 6.1392Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[304.03px] top-[116.65px] absolute"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.1875 6.13925C10.8928 9.22012 8.15585 11.4842 5.07498 11.1895C1.9914 10.8946 -0.268412 8.15258 0.0262659 5.07171C0.320944 1.99084 3.05917 -0.268993 6.14274 0.0259434C9.22362 0.320622 11.4821 3.05838 11.1875 6.13925Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[274.10px] top-[164.66px] absolute"
              >
                <svg
                  width="33"
                  height="11"
                  viewBox="0 0 33 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.66538e-05 2.56183C5.66538e-05 2.56183 4.12943 7.82099 14.8329 7.33743C25.5339 6.855 32.5597 -4.19236e-05 32.5597 -4.19236e-05C32.5597 -4.19236e-05 26.8605 11.1534 15.3969 10.5178C3.93206 9.88447 0.755121 4.37179 5.66538e-05 2.56183Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[199.21px] top-[27px] absolute"
              >
                <svg
                  width="146"
                  height="114"
                  viewBox="0 0 146 114"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19.8799 113.72C19.8799 113.72 41.0885 108.594 26.2147 86.8155C26.2147 86.8155 30.2385 90.3387 34.0227 88.7646C37.8072 87.188 36.5167 82.9462 36.5167 82.9462C36.5167 82.9462 46.721 83.9222 66.2916 73.68C85.8626 63.4443 80.787 41.1538 80.787 41.1538C80.787 41.1538 88.1884 51.7936 97.1384 51.924C106.088 52.0543 107.028 47.3001 107.028 47.3001C107.028 47.3001 133.878 52.7724 143.106 44.9364C152.335 37.0963 130.873 18.3303 118.027 15.8885C105.179 13.4492 106.025 14.7406 106.025 14.7406C106.025 14.7406 121.526 9.68161 117.573 5.43127C113.62 1.17718 85.7998 -6.81495 52.7885 11.5912C19.7794 29.9902 14.3822 63.6299 14.3822 63.6299C14.3822 63.6299 10.7511 56.015 8.05125 58.906C5.35275 61.7969 10.8775 72.4157 10.8775 72.4157C10.8775 72.4157 6.12761 68.8973 2.58007 75.5833C-0.966097 82.269 -2.75853 101.009 10.2291 113.384L19.8799 113.72Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[353.47px] top-[99.07px] absolute"
              >
                <svg
                  width="19"
                  height="39"
                  viewBox="0 0 19 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.000114476 2.54125L4.22973 38.741C4.22973 38.741 16.1151 31.7209 17.8504 17.673C19.584 3.62495 7.70915 -4.40423 0.000114476 2.54125Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[202.99px] top-[146.65px] absolute"
              >
                <svg
                  width="35"
                  height="36"
                  viewBox="0 0 35 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.7784 1.60648L34.3983 32.9301C34.3983 32.9301 18.4036 40.3695 6.9299 30.3028C-4.54416 20.2418 -2.32864 -6.83308 17.7784 1.60648Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[294.18px] top-[90.25px] absolute"
              >
                <svg
                  width="24"
                  height="11"
                  viewBox="0 0 24 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M23.8133 6.82212C23.9082 6.66724 12.4964 -4.75565 4.83809 2.29728C-2.81946 9.35301 0.6873 11.3355 1.55979 10.8023C2.43297 10.2654 4.35331 5.22022 10.2799 5.52768C16.2079 5.83494 21.991 9.78347 23.8133 6.82212Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[205.12px] top-[67.59px] absolute"
              >
                <svg
                  width="16"
                  height="32"
                  viewBox="0 0 16 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.2096 29.286C15.2096 29.286 9.4765 12.0764 11.9511 6.12566C14.4246 0.172085 15.1161 -4.35178e-05 15.1161 -4.35178e-05L7.05794 2.08635C7.05794 2.08635 6.46864 8.69295 8.57729 14.0158C10.6878 19.3335 12.2234 24.5081 12.1844 24.6373C12.1451 24.7696 0.243697 13.2188 0.243697 13.2188L-0.000484238 15.7717L15.0064 31.4103L15.2096 29.286Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[363.04px] top-[107.22px] absolute"
              >
                <svg
                  width="7"
                  height="16"
                  viewBox="0 0 7 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.58269 0.0565143L0.442383 14.679L6.71874 7.7229"
                    stroke="#461B1B"
                    strokeWidth="0.340716"
                    strokeMiterlimit="10"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[211.42px] top-[156.07px] absolute"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.123019 0.118412L14.8018 15.3184L3.68557 13.3205"
                    stroke="#461B1B"
                    strokeWidth="0.340716"
                    strokeMiterlimit="10"
                  />
                </svg>
              </div>
            </div>
          </>
        )}

        {activeTab === "elementary" && (
          <>
            <div className="w-[637.31px] h-[585.86px] relative">
              <Image
                width={1024}
                height={1024}
                alt="Header 1"
                className="w-80 h-96 object-cover left-[334.14px] top-0 absolute origin-top-left rotate-[9.88deg] rounded-2xl border-[12px] border-white"
                src="/sd-header1.png"
              />
              <Image
                width={1024}
                height={1024}
                alt="Header 2"
                className="w-80 h-96 left-0 object-cover top-[162px] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
                src="/sd-header.png"
              />
              <div
                data-svg-wrapper
                className="left-[323.66px] top-[356.99px] absolute"
              >
                <Image height={233} width={233} src="/sd.svg" alt="character" />
              </div>
            </div>

            <div className="w-[748px] inline-flex flex-col justify-end items-start z-10 gap-6 ml-auto mr-60">
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-white text-8xl font-bold font-triplex leading-[114.84px]">
                  Kurikulum SAI SD
                </div>
                <div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
                  Belajar Cara Belajar
                </div>
              </div>
              <div className="self-stretch p-6 bg-white rounded-2xl outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
                <div className="flex-1 justify-start">
                  <span className="text-orange-950 text-base font-normal font-formata leading-6">
                    Jenjang Sekolah Dasar (SD) di Sekolah Alam Indonesia adalah
                  </span>
                  <span className="text-orange-950 text-base font-medium font-formata leading-5">
                    {" "}
                    fase membangun fondasi belajar seumur hidup
                  </span>
                  <span className="text-orange-950 text-base font-normal font-formata leading-6">
                    . Tujuan utamanya adalah agar anak mampu{" "}
                  </span>
                  <span className="text-orange-950 text-base font-medium font-formata leading-5">
                    belajar cara belajar
                  </span>
                  <span className="text-orange-950 text-base font-normal font-formata leading-6">
                    —sebuah kemampuan dasar yang akan menjadi bekal utama mereka
                    menghadapi berbagai tantangan di masa depan. Proses belajar
                    di SAI bukan sekadar menyerap informasi, tapi tentang
                    mengenali diri, membangun semangat belajar, dan mengambil
                    tanggung jawab atas pembelajaran itu sendiri.
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </PageHeaderCurriculum>

      {/* KB TK Content */}
      {activeTab === "kbtk" && (
        <>
          <div className="self-stretch px-28 py-16 flex justify-center items-center gap-10">
            <div className="pr-6 bg-custom-jingga-SAI-500 rounded-2xl flex justify-center items-center gap-10">
              <Image
                alt="filosofi"
                width={552}
                height={337}
                className="self-stretch rounded-tl-2xl rounded-bl-2xl"
                src="/filosofi-tk.png"
              />
              <div className="flex-1 py-10 inline-flex flex-col justify-center items-start gap-6">
                <div className="self-stretch justify-start text-white text-3xl font-medium font-formata leading-8">
                  Filosofi Kurikulum SAI KBTK
                </div>
                <div className="self-stretch justify-start">
                  <span className="text-white text-base font-normal font-formata leading-6">
                    Kurikulum KB SAI TK disusun untuk memfasilitasi perkembangan
                    anak secara holistik dan personal, dengan prinsip:
                    <br />
                    <br />
                  </span>
                  <span className="text-white text-base font-normal font-formata leading-6">
                    Anak adalah individu unik yang belajar melalui interaksi
                    langsung dengan lingkungan.
                    <br />
                    Bermain adalah cara alami anak untuk memahami dunia.
                    <br />
                    Guru berperan sebagai pengamat aktif dan fasilitator
                    pembelajaran, bukan pengisi pengetahuan semata.
                    <br />
                    Lingkungan belajar didesain sebagai ruang yang kaya
                    stimulasi dan mendorong eksplorasi bebas namun terarah.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="self-stretch px-28 py-16 flex justify-center items-center gap-48">
            <div className="w-[574px] inline-flex flex-col justify-start items-start gap-10">
              <div className="self-stretch h-24 flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                  Tujuan Kurikulum SAI KBTK
                </div>
                <div className="self-stretch flex-1 justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                  Kurikulum SAI KB TK bertujuan menumbuhkan kesiapan belajar dan
                  karakter positif anak sejak dini melalui:
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start gap-6">
                <div className="flex-1 self-stretch p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Karakter
                  </div>
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                    Membentuk nilai dasar seperti empati, disiplin, kejujuran,
                    dan tanggung jawab dalam situasi keseharian yang konkret.
                  </div>
                </div>
                <div className="flex-1 self-stretch p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Kepemimpinan
                  </div>
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                    Menumbuhkan keberanian berinisiatif, percaya diri, kemampuan
                    berinteraksi sosial, dan mengenal peran dalam kelompok.
                  </div>
                </div>
                <div className="flex-1 p-4 bg-custom-jingga-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Keterampilan Berpikir
                  </div>
                  <div className="self-stretch justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                    Merangsang rasa ingin tahu, kemampuan observasi, berpikir
                    sebab-akibat, dan pemecahan masalah sederhana melalui
                    permainan eksploratif dan aktivitas tematik.
                  </div>
                </div>
              </div>
            </div>
            <Image
              width={684}
              height={415}
              alt="keluarga"
              src={"/Group 140.png"}
            />
          </div>

          <div className="self-stretch px-28 py-14 relative bg-custom-jingga-SAI-100 flex flex-col justify-center items-center gap-28 overflow-hidden">
            <Image
              width={1600}
              height={1700}
              alt="bg-tk"
              className="w-full h-auto top-0 absolute bg-blend-multiply opacity-10"
              src="/bg-tk.png"
            />
            <div className="w-[486px] h-24 flex flex-col justify-start items-center gap-6">
              <div className="self-stretch text-center justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Strategi Pembelajaran
              </div>
              <div className="self-stretch flex-1 text-center justify-start text-custom-jingga-SAI-950 text-base font-normal font-formata leading-6">
                Kegiatan belajar dilakukan secara tematik, integratif, dan
                berbasis pengalaman nyata, dengan pendekatan:
              </div>
            </div>
            <div className="w-[1200px] inline-flex justify-start items-start gap-4">
              <div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
                  Play-Based Learning
                </div>
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                   Anak belajar melalui permainan terstruktur maupun bebas. Guru
                  melakukan observasi dan intervensi edukatif untuk mengarahkan
                  aktivitas bermain menjadi pembelajaran yang bermakna.
                </div>
                <div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
                <Image
                  width={113}
                  height={113}
                  alt="circle"
                  className="size-28 left-[87px] top-[-67px] absolute rounded-full"
                  src="/Ellipse 7.png"
                />
              </div>
              <div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
                  Outing dan Observasi Alam
                </div>
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                  Aktivitas luar ruang seperti menyentuh tanah, melihat
                  kupu-kupu, menyiram tanaman, atau menjelajah taman, menjadi
                  sarana utama mengenalkan konsep dasar kehidupan dan alam.
                </div>
                <div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
                <Image
                  width={113}
                  height={113}
                  alt="circle 2"
                  className="size-28 left-[87px] top-[-67px] absolute rounded-full"
                  src="/Ellipse 7-1.png"
                />
              </div>
              <div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
                  Proyek Mini (Mini Project)
                </div>
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                  Anak-anak dilibatkan dalam proyek sederhana yang menggabungkan
                  seni, sains, bahasa, dan sosial. Misalnya membuat pasar mini,
                  membuat makanan sehat, atau mendekorasi ruang kelas.
                </div>
                <div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
                <Image
                  width={113}
                  height={113}
                  alt="circle 2"
                  className="size-28 left-[87px] top-[-67px] absolute rounded-full"
                  src="/Ellipse 7-2.png"
                />
              </div>
              <div className="flex-1 px-4 pt-14 pb-4 relative bg-white rounded-2xl outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-4">
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-lg font-medium font-formata leading-6">
                  Refleksi dan Cerita
                </div>
                <div className="self-stretch text-center justify-start text-custom-jingga-SAI-900 text-xs font-normal font-formata leading-4">
                  Anak diajak menyampaikan pengalaman dan perasaannya melalui
                  cerita, gambar, atau ekspresi verbal. Ini menjadi dasar untuk
                  melatih kemampuan metakognitif sejak dini.
                </div>
                <div className="size-28 left-[87px] top-[-67px] absolute bg-custom-jingga-SAI-200 rounded-full" />
                <Image
                  width={113}
                  height={113}
                  alt="circle 3"
                  className="size-28 left-[87px] top-[-67px] absolute rounded-full"
                  src="/Ellipse 7-3.png"
                />
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Lingkungan Belajar di SAI KBTK
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Lingkungan belajar di SAI KB TK dirancang sebagai “laboratorium
                kehidupan”: ruang kelas terbuka, kebun kecil, dapur anak, pojok
                eksplorasi, serta tempat duduk dari alam yang memberi kebebasan
                sekaligus arah dalam pembelajaran.
                <br />
                <br />
                Setiap sudut berfungsi sebagai rangsangan alami untuk bertanya,
                mencoba, dan membangun makna. Kami mengutamakan keseimbangan
                antara stimulasi otak kiri dan kanan, serta perkembangan motorik
                kasar dan halus, dalam suasana yang hangat, aman, dan penuh
                cinta.
              </div>
            </div>

            <div className="self-stretch inline-flex justify-center items-center gap-6">
              <div className="w-72 inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1024}
                  height={1024}
                  alt="tkbawah1"
                  className="w-full h-52 object-cover rounded-2xl"
                  src="/tkbawah1.png"
                />
                <Image
                  width={1024}
                  height={1024}
                  alt="tkbawah2"
                  className="w-full object-cover h-52 rounded-2xl"
                  src="/tkbawah2.png"
                />
              </div>
              <Image
                width={1024}
                height={1024}
                alt="tkbawah3"
                className="w-96 h-[28rem] object-cover rounded-2xl"
                src="/tkbawah3.png"
              />
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1024}
                  height={1024}
                  alt="tkbawah4"
                  className="w-full object-cover h-72 rounded-2xl"
                  src="/tkbawah4.png"
                />
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={1024}
                    height={1024}
                    alt="tkbawah5"
                    className="w-72 h-32 object-cover rounded-2xl"
                    src="/tkbawah5.png"
                  />
                  <Image
                    width={1024}
                    height={1024}
                    alt="tkbawah6"
                    className="w-44 h-32 object-cover rounded-2xl"
                    src="/tkbawah6.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Sekolah Dasar Content */}
      {activeTab === "elementary" && (
        <>
          <div className="self-stretch px-28 py-16 inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
              Struktur Perkembangan Pembelajaran SAI SD
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
              Untuk mencapai tujuan “belajar cara belajar”, kurikulum SAI SD
              dirancang dalam tiga fase pembelajaran yang progresif:
            </div>
          </div>

          <div className="self-stretch px-28 py-10 flex flex-col items-center gap-14 relative">
            <div className="absolute left-[42%] rotate-9 transform -translate-x-1/2 top-6 size-10 bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
              <div className="text-custom-hijau-SAI-900 text-2xl font-medium font-formata leading-7">
                1
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-14">
              <Image
                width={1024}
                height={1024}
                alt="3902873"
                className="w-[637px] h-[478px] object-cover rounded-2xl"
                src="/sd-second.png"
              />

              <div className="flex-1 p-6 bg-zinc-100 rounded-2xl inline-flex flex-col justify-start items-start gap-8">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                  <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">
                    Belajar Dasar-dasar Belajar (SD 1–2)
                  </div>
                  <div className="self-stretch justify-start">
                    <span className="text-neutral-600 text-base font-normal font-formata leading-6">
                      Di fase awal ini, anak dikenalkan pada dunia belajar
                      sebagai pengalaman yang menyenangkan, bermakna, dan
                      relevan dengan kehidupan sehari-hari. Anak dibantu untuk:
                      <br />
                    </span>
                    <span className="text-neutral-600 text-base font-normal font-formata leading-6">
                      Mengenal rutinitas belajar dan cara berinteraksi di
                      lingkungan sosial,
                      <br />
                      Membangun rasa ingin tahu dan kegembiraan dalam
                      mengeksplorasi hal baru,
                      <br />
                      Memahami hubungan antara pengalaman dan makna.
                    </span>
                  </div>
                </div>
                <div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Metode Utama
                  </div>
                  <div className="self-stretch justify-start text-white text-base font-normal font-formata leading-6">
                    Pembelajaran tematik integratif
                    <br />
                    Outing dan observasi
                    <br />
                    Proyek-proyek sederhana
                    <br />
                    Permainan edukatif yang membangun logika, emosi, dan sosial
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*<div className="self-stretch px-28 py-10 inline-flex justify-start items-start gap-14">
            <div className="w-[690px] p-6 bg-zinc-100 rounded-2xl inline-flex flex-col justify-start items-start gap-8">
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-['Formata-Medium'] leading-7">
                  Membangun Tradisi Belajar (SD 3–4)
                </div>
                <div className="self-stretch justify-start">
                  <span className="text-neutral-600 text-base font-normal font-['Formata'] leading-6">
                    Di fase ini, anak mulai mengembangkan kebiasaan belajar yang
                    lebih dalam dan terstruktur. Mereka mulai:
                    <br />
                  </span>
                  <span className="text-neutral-600 text-base font-normal font-['Formata'] leading-6">
                    Mampu menyusun rencana sederhana untuk belajar dan bekerja
                    kelompok,
                    <br />
                    Mengembangkan keterampilan bertanya, berpikir kritis, dan
                    refleksi,
                    <br />
                    Menyadari hubungan antara ilmu yang dipelajari dan realitas
                    sekitarnya.
                  </span>
                </div>
              </div>
              <div className="self-stretch p-4 bg-Primary-Hijau-SAI-Hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
                <div className="w-[588px] flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-['Formata-Medium'] leading-6">
                    Program Unggulan
                  </div>
                  <div className="self-stretch justify-start">
                    <span className="text-white text-base font-medium font-['Formata-Medium'] leading-5">
                      Journey SD 3:
                    </span>
                    <span className="text-white text-base font-normal font-['Formata'] leading-6">
                      {" "}
                      petualangan tematik bermalam, mengeksplorasi tema
                      pembelajaran secara nyata
                      <br />
                    </span>
                    <span className="text-white text-base font-medium font-['Formata-Medium'] leading-5">
                      Discovery SD 4:
                    </span>
                    <span className="text-white text-base font-normal font-['Formata'] leading-6">
                      {" "}
                      perjalanan eksploratif untuk bertemu langsung dengan
                      sumber pengetahuan (alam, tokoh, komunitas)
                    </span>
                  </div>
                </div>
                <div className="w-[588px] flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-['Formata-Medium'] leading-6">
                    Strategi Pembelajaran
                  </div>
                  <div className="self-stretch justify-start text-white text-base font-normal font-['Formata'] leading-6">
                    Project-Based Learning lintas mata pelajaran
                    <br />
                    Kolaborasi kelompok kecil
                    <br />
                    Refleksi pasca pengalaman
                  </div>
                </div>
              </div>
            </div>
            <img
              className="w-[454px] h-[543px] rounded-2xl"
              src="https://placehold.co/454x543"
            />
            <div className="size-10 bg-Primary-Hijau-SAI-Hijau-SAI-300 rounded-full" />
            <div className="justify-start text-Primary-Hijau-SAI-Hijau-SAI-900 text-2xl font-medium font-['Formata-Medium'] leading-7">
              2
            </div>
          </div>*/}

          <div className="self-stretch px-28 py-16 flex justify-center bg-custom-hijau-SAI-50 items-center gap-48">
            <div className="w-[574px] inline-flex flex-col justify-start items-start gap-10">
              <div className="self-stretch h-24 flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                  Tiga Ranah Pengembangan Kurikulum SAI SD
                </div>
                <div className="self-stretch flex-1 justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                  Di seluruh fase tersebut, pembelajaran SAI SD mengembangkan
                  tiga ranah utama:
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start gap-6">
                <div className="flex-1 self-stretch p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Karakter
                  </div>
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-xs font-normal font-formata leading-4">
                    Menguatkan nilai-nilai seperti jujur, tangguh, peduli, dan
                    bertanggung jawab melalui praktik keseharian dan komunitas.
                  </div>
                </div>
                <div className="flex-1 self-stretch p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Kepemimpinan
                  </div>
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-xs font-normal font-formata leading-4">
                    Memberi kesempatan anak untuk memimpin kelompok,
                    menyelesaikan konflik, membuat keputusan, dan tampil sebagai
                    kontributor aktif.
                  </div>
                </div>
                <div className="flex-1 p-4 bg-custom-hijau-SAI-200 rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-base font-medium font-formata leading-5">
                    Ranah Keterampilan Berpikir
                  </div>
                  <div className="self-stretch justify-start text-custom-hijau-SAI-900 text-xs font-normal font-formata leading-4">
                    Melatih keterampilan berpikir kritis, kreatif, reflektif,
                    dan sistematis melalui eksplorasi dan penyelesaian masalah
                    nyata.
                  </div>
                </div>
              </div>
            </div>
            <Image
              width={684}
              height={415}
              alt="keluarga"
              src={"/Group 140.png"}
            />
          </div>
        </>
      )}

      {/* Sekolah Lanjutan Content */}
      {activeTab === "secondary" && (
        <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
              Kurikulum Sekolah Lanjutan
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
              Konten untuk kurikulum Sekolah Lanjutan akan ditampilkan di sini.
              <br />
              <br />
              Ini adalah halaman placeholder untuk konten Sekolah Lanjutan SAI.
            </div>
          </div>
        </div>
      )}

      {/* SAI Bless Content */}
      {activeTab === "saibless" && (
        <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
              Kurikulum SAI Bless
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
              Konten untuk kurikulum SAI Bless akan ditampilkan di sini.
              <br />
              <br />
              Ini adalah halaman placeholder untuk konten SAI Bless.
            </div>
          </div>
        </div>
      )}

      {/* Inclusive Special Treatment Content */}
      {activeTab === "inclusive" && (
        <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
          <div className="self-stretch flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
              Kurikulum Inclusive Special Treatment
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
              Konten untuk kurikulum Inclusive Special Treatment akan
              ditampilkan di sini.
              <br />
              <br />
              Ini adalah halaman placeholder untuk konten Inclusive Special
              Treatment.
            </div>
          </div>
        </div>
      )}

      <Footer />
      <div className="fixed bottom-10 left-1/2 right-0 w-fit px-10 py-2 bg-white -translate-x-1/2 shadow-md shadow-[#52A441] rounded-2xl outline-1 outline-offset-[-1px] outline-zinc-400 flex justify-center items-center gap-20 overflow-hidden z-50">
        <div className="flex justify-center items-center gap-6">
          <div
            onClick={() => setActiveTab("kbtk")}
            data-state={activeTab === "kbtk" ? "Focused" : "Default"}
            data-trailing-icon="false"
            className={`self-stretch ${activeTab === "kbtk" ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer transition-colors`}
          >
            <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
            <div className="size- inline-flex justify-start items-center gap-2">
              <div
                className={`justify-center text-base font-normal font-formata leading-6 ${activeTab === "kbtk" ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
              >
                SAI KB TK
              </div>
            </div>
            {activeTab === "kbtk" && (
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--custom-jingga-SAI-500, #F76418)"
                  />
                </svg>
              </div>
            )}
            {activeTab !== "kbtk" && (
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            )}
          </div>

          <div
            onClick={() => setActiveTab("elementary")}
            data-state={activeTab === "elementary" ? "Focused" : "Default"}
            data-trailing-icon="false"
            className={`self-stretch ${activeTab === "elementary" ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer hover:text-custom-jingga-SAI-500 transition-colors`}
          >
            <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
            <div className="size- inline-flex justify-start items-center gap-2">
              <div
                className={`justify-center text-base font-normal font-formata leading-6 ${activeTab === "elementary" ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
              >
                SAI Sekolah Dasar
              </div>
            </div>
            {activeTab === "elementary" && (
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--color-custom-jingga-SAI-500)"
                  />
                </svg>
              </div>
            )}
            {activeTab !== "elementary" && (
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            )}
          </div>

          <div
            onClick={() => setActiveTab("secondary")}
            data-state={activeTab === "secondary" ? "Focused" : "Default"}
            data-trailing-icon="false"
            className={`self-stretch  ${activeTab === "secondary" ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer hover:text-custom-jingga-SAI-500 transition-colors`}
          >
            <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
            <div className="size- inline-flex justify-start items-center gap-2">
              <div
                className={`justify-center text-base font-normal font-formata leading-6 ${activeTab === "secondary" ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
              >
                SAI Sekolah Lanjutan
              </div>
            </div>
            {activeTab === "secondary" && (
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--custom-jingga-SAI-500, #F76418)"
                  />
                </svg>
              </div>
            )}
            {activeTab !== "secondary" && (
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            )}
          </div>

          <div
            onClick={() => setActiveTab("saibless")}
            data-state={activeTab === "saibless" ? "Focused" : "Default"}
            data-trailing-icon="false"
            className={`self-stretch ${activeTab === "saibless" ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer hover:text-custom-jingga-SAI-500 transition-colors`}
          >
            <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
            <div className="size- inline-flex justify-start items-center gap-2">
              <div
                className={`justify-center text-base font-normal font-formata leading-6 ${activeTab === "saibless" ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
              >
                SAI Bless
              </div>
            </div>
            {activeTab === "saibless" && (
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--custom-jingga-SAI-500, #F76418)"
                  />
                </svg>
              </div>
            )}
            {activeTab !== "saibless" && (
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            )}
          </div>

          <div
            onClick={() => setActiveTab("inclusive")}
            data-state={activeTab === "inclusive" ? "Focused" : "Default"}
            data-trailing-icon="false"
            className={`self-stretch ${activeTab === "inclusive" ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer hover:text-custom-jingga-SAI-500 transition-colors`}
          >
            <div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
            <div className="size- inline-flex justify-start items-center gap-2">
              <div
                className={`justify-center text-base font-normal font-formata leading-6 ${activeTab === "inclusive" ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
              >
                SAI Inclusive Special Treatment
              </div>
            </div>
            {activeTab === "inclusive" && (
              <div data-svg-wrapper>
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 6 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="6"
                    height="6"
                    rx="3"
                    fill="var(--custom-jingga-SAI-500, #F76418)"
                  />
                </svg>
              </div>
            )}
            {activeTab !== "inclusive" && (
              <div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
