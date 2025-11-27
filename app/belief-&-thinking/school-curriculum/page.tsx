"use client";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeaderCurriculum from "@/components/page-header/PageHeaderCurriculum";
import Image from "next/image";
import { useState, useEffect } from "react";
import SlCarousel from "@/components/carousel/SlCarousel";

export default function Page() {
  const [activeTab, setActiveTab] = useState("kbtk");

  useEffect(() => {
    // Check if there's a saved tab in localStorage
    const savedTab = localStorage.getItem("selectedTab");
    if (savedTab) {
      setActiveTab(savedTab);
      localStorage.removeItem("selectedTab"); // Clear it after using
    }
  }, []);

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
        children2={
          activeTab === "kbtk" && (
            <>
              <Image
                width={1024}
                height={1536}
                className="absolute w-30 h-auto -bottom-20 left-30 -rotate-20"
                src={"/backpack.png"}
                alt="backpack"
              />
              <Image
                width={500}
                height={500}
                className="absolute w-40 h-auto -bottom-13 right-1/4 rotate-14"
                src={"/book.png"}
                alt="backpack"
              />
            </>
          ) || activeTab === "elementary" && (
            <>
              <Image
                width={500}
                height={500}
                className="absolute w-38 h-auto -bottom-10 right-1/6 -rotate-0"
                src={"/magnifying_glass.png"}
                alt="backpack"
              />
              <Image
                width={500}
                height={500}
                className="absolute w-40 h-auto top-1/4 -right-10 -rotate-18"
                src={"/hat.png"}
                alt="backpack"
              />
            </>
          )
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
                className="size-96 left-[365.14px] object-cover top-[5px] absolute origin-top-left rotate-[9.88deg] rounded-2xl border-[12px] border-white"
                src="/kurikulum/header-saitk-2.jpg"
              />
              <div className="size-64 left-[159px] top-0 absolute bg-custom-jingga-SAI-100 rounded-full" />
              <Image
                width={80}
                height={96}
                alt="8f=dfkjsh"
                unoptimized
                className="w-86 h-auto left-0 top-[231px] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
                src="/kurikulum/header-saitk-1.jpg"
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
                src="/kurikulum/header-saisd-2.jpg"
              />
              <Image
                width={1024}
                height={1024}
                alt="Header 2"
                className="w-80 h-96 left-0 object-cover top-[162px] absolute origin-top-left rotate-[-14.59deg] rounded-2xl border-[12px] border-white"
                src="/kurikulum/header-saisd-1.png"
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

        {activeTab === "secondary" && (
          <>
            <div className="w-[748px] inline-flex flex-col justify-start items-start gap-6 z-10 ml-48">
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-white text-8xl font-bold font-triplex leading-[114.84px]">
                  Kurikulum SL
                </div>
                <div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
                  Mengantarkan Anak Menuju Kedewasaan
                </div>
              </div>
              <div className="self-stretch p-6 bg-white rounded-2xl outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
                <div className="flex-1 justify-start">
                  <span className="text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
                    Jenjang Sekolah Lanjutan Sekolah Alam Indonesia (SL SAI)
                    setara dengan SMP adalah fase transisi penting, di mana
                    anak-anak memasuki masa remaja dengan dinamika fisik, emosi,
                    sosial, dan spiritual yang semakin kompleks. Kurikulum SAI
                    SMP dirancang untuk{" "}
                  </span>
                  <span className="text-custom-biru-SAI-950 text-base font-medium font-formata leading-5">
                    mengantarkan anak menuju kedewasaan
                  </span>
                  <span className="text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
                    , agar mereka tidak hanya cakap secara akademis, tetapi juga
                    matang dalam karakter, tangguh dalam menghadapi tantangan,
                    dan mampu mengambil peran nyata di lingkungannya.
                  </span>
                </div>
              </div>
            </div>

            <div className="w-[537.45px] h-[579.93px] absolute right-0 mr-48">
              <Image
                width={1024}
                height={1024}
                alt="header1"
                className="w-80 h-96 left-[20.50px] top-[32.08px] absolute origin-top-left rotate-[-5.94deg] rounded-2xl border-[12px] object-cover border-white"
                src="/kurikulum/header-saismp-1.jpg"
              />
              <Image
                width={1024}
                height={1024}
                alt="header2"
                className="w-72 h-96 left-[252.22px] top-[182.99px] absolute origin-top-left rotate-[9.28deg] rounded-2xl border-[12px] object-cover border-white"
                src="/kurikulum/header-saismp-2.jpg"
              />
              <div className="size-52 left-0 top-[305.99px] absolute bg-custom-biru-SAI-50 rounded-full" />
              <div
                data-svg-wrapper
                className="left-[45.59px] top-[360.57px] absolute"
              >
                <svg
                  width="121"
                  height="115"
                  viewBox="0 0 121 115"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.154 57.1495C15.7419 43.254 29.0028 6.62058 63.7219 0.461357C98.4438 -5.69787 100.611 51.8586 100.611 51.8586C109.532 45.2287 123.757 50.4384 120.381 64.6477C117.008 78.8596 100.611 78.8596 100.611 78.8596C99.8866 92.3601 85.662 117.703 58.1791 113.913C30.6907 110.124 23.9391 85.9656 23.9391 85.9656C23.9391 85.9656 19.8419 90.94 9.71718 87.3884C-0.410264 83.8341 -2.09818 70.0955 2.24137 61.5694C6.58091 53.0433 17.1902 58.0151 17.1902 58.0151L18.154 57.1495Z"
                    fill="#F79767"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[102.74px] top-[406.73px] absolute"
              >
                <svg
                  width="9"
                  height="25"
                  viewBox="0 0 9 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.92461 0.0145416C2.92461 0.0145416 10.7684 21.1717 8.31757 22.9361C5.86945 24.7005 0.525635 24.479 0.0807703 22.9361C-0.364094 21.3932 1.09056 -0.647463 2.92461 0.0145416Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[78.56px] top-[424.31px] absolute"
              >
                <svg
                  width="18"
                  height="5"
                  viewBox="0 0 18 5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.5839 2.19692C17.5839 3.41216 13.6456 4.396 8.79196 4.396C3.93835 4.396 0 3.41216 0 2.19692C0 0.98167 3.93835 3.14713e-05 8.79196 3.14713e-05C13.6456 3.14713e-05 17.5839 0.98167 17.5839 2.19692Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[115.93px] top-[422.11px] absolute"
              >
                <svg
                  width="18"
                  height="5"
                  viewBox="0 0 18 5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.5839 2.19914C17.5839 3.41212 13.6477 4.396 8.79049 4.396C3.93611 4.396 0 3.41212 0 2.19914C0 0.983906 3.93611 3.14713e-05 8.79049 3.14713e-05C13.6477 3.14713e-05 17.5839 0.983906 17.5839 2.19914Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[144.50px] top-[408.93px] absolute"
              >
                <svg
                  width="22"
                  height="31"
                  viewBox="0 0 22 31"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 3.09806V30.6472C0 30.6472 12.4278 32.43 19.0902 22.5055C25.7466 12.5838 21.511 -7.74549 0 3.09806Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[43.40px] top-[415.52px] absolute"
              >
                <svg
                  width="27"
                  height="36"
                  viewBox="0 0 27 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20.4213 1.78568L26.3758 32.0125C26.3758 32.0125 20.4638 39.1117 7.75835 32.0125C-4.9471 24.9134 0.32156 5.8006 6.83158 1.78568C13.3359 -2.23208 20.4213 1.78568 20.4213 1.78568Z"
                    fill="#F14A4E"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[85.16px] top-[413.32px] absolute"
              >
                <svg
                  width="7"
                  height="7"
                  viewBox="0 0 7 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.59395 3.29702C6.59395 5.11814 5.11536 6.59399 3.29701 6.59399C1.47865 6.59399 0 5.11814 0 3.29702C0 1.47869 1.47865 4.72069e-05 3.29701 4.72069e-05C5.11536 4.72069e-05 6.59395 1.47869 6.59395 3.29702Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[120.33px] top-[408.93px] absolute"
              >
                <svg
                  width="7"
                  height="7"
                  viewBox="0 0 7 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.59395 3.29559C6.59395 5.1175 5.11752 6.59399 3.2984 6.59399C1.47371 6.59399 0 5.1175 0 3.29559C0 1.47647 1.47371 4.673e-05 3.2984 4.673e-05C5.11752 4.673e-05 6.59395 1.47647 6.59395 3.29559Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[80.76px] top-[393.54px] absolute"
              >
                <svg
                  width="9"
                  height="5"
                  viewBox="0 0 9 5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.79193 1.66343C8.79193 1.66343 6.50696 -0.46147 3.8839 0.0920281C1.26565 0.647647 -0.827484 4.9017 0.323398 4.34608C1.47428 3.79046 3.14546 1.20111 5.23862 1.75673C7.32939 2.31235 8.47783 2.49686 8.79193 1.66343Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[115.93px] top-[389.14px] absolute"
              >
                <svg
                  width="9"
                  height="7"
                  viewBox="0 0 9 7"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.79193 4.53987C8.79193 4.53987 4.98021 -0.95389 2.97124 0.145494C0.959835 1.24488 -0.413458 5.77789 0.113049 6.46461C0.641982 7.15133 2.99307 4.95254 3.8811 3.44364C4.76913 1.93159 6.67623 5.36519 7.73167 5.63925C8.79196 5.91646 8.79193 4.53987 8.79193 4.53987Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[87.35px] top-[437.50px] absolute"
              >
                <svg
                  width="29"
                  height="14"
                  viewBox="0 0 29 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 0.0491943C0 0.0491943 0.821484 -0.354691 2.36553 1.15427C3.90705 2.66075 6.47538 9.6902 12.4361 10.2948C18.3993 10.8969 24.8747 7.78229 26.5176 7.78229C28.1605 7.78229 28.5738 8.18372 28.5738 8.18372C28.5738 8.18372 21.5837 14.3112 11.9214 13.0054C2.26157 11.6997 0 0.0491943 0 0.0491943Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[45.59px] top-[342.99px] absolute"
              >
                <svg
                  width="113"
                  height="86"
                  viewBox="0 0 113 86"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.7331 74.1695C12.7331 74.1695 17.3114 75.6497 17.5075 76.6658C17.7063 77.6791 18.9292 83.9404 18.9292 83.9404C18.9292 83.9404 23.1889 78.6018 23.0391 75.6937C22.892 72.78 19.779 64.363 19.779 64.363C19.779 64.363 23.1753 70.4979 24.7331 69.2155C26.2883 67.9303 21.6201 56.6573 21.6201 56.6573C21.6201 56.6573 24.5888 57.3713 28.1294 54.0897C31.6674 50.808 31.9506 39.395 31.9506 39.395C31.9506 39.395 69.4488 47.812 80.9123 48.526C92.3731 49.2372 93.2256 45.8155 93.2256 45.8155C93.2256 45.8155 92.9396 56.5145 93.2256 60.5129C93.5061 64.5058 97.8911 73.9636 97.8911 73.9636C97.8911 73.9636 95.7694 76.7482 96.1943 79.1895C96.6219 81.6281 97.5969 86.9062 98.877 85.4809C100.157 84.0529 100.566 69.4572 100.566 69.4572L103.897 68.1088C103.897 68.1088 107.516 61.6416 106.525 56.0834C105.533 50.5224 100.582 42.2455 100.582 42.2455C100.582 42.2455 103.556 43.1023 103.556 41.6771C103.556 40.2491 101.857 38.2526 101.857 38.2526C101.857 38.2526 113.742 25.4089 111.904 24.1265C110.063 22.844 97.3273 25.9829 93.7894 24.1265C90.2515 22.2728 85.0167 0.583702 71.5704 0.0125046C58.1296 -0.555946 46.1023 18.2771 39.4486 18.2771C39.4486 18.2771 44.4845 15.4239 43.6647 14.2815C42.8476 13.1418 39.4487 13.2819 31.5231 15.8523C23.6002 18.4199 -1.87071 34.1032 0.109326 49.3031C2.09209 64.5058 7.3268 73.9636 7.3268 73.9636H13.4113L12.7331 74.1695Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[39px] top-[406.73px] absolute"
              >
                <svg
                  width="18"
                  height="11"
                  viewBox="0 0 18 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17.5839 8.22127C17.5839 8.22127 9.46679 -0.214535 5.18419 0.00426102C0.901582 0.223058 0 1.60335 0 1.60335L1.91722 6.88419C1.91722 6.88419 6.87602 5.27428 10.0316 5.73618C13.1872 6.19539 15.1045 8.22127 15.1045 8.22127C15.1045 8.22127 10.371 7.49195 9.69219 8.22127C9.01599 8.94789 8.79062 9.98245 8.79062 9.98245L10.4639 10.99L17.5839 8.22127Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[87.35px] top-[345.18px] absolute"
              >
                <svg
                  width="14"
                  height="18"
                  viewBox="0 0 14 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 17.5837C0 17.5837 5.20461 13.5376 5.89871 10.7366C6.59518 7.93557 6.73493 2.80088 7.77489 1.86633C8.81486 0.931784 11.5912 -0.000118256 11.5912 -0.000118256V2.56722C11.5912 2.56722 8.5377 3.50177 8.26054 4.43367C7.98337 5.36822 6.90314 11.8251 6.90314 11.8251C6.90314 11.8251 8.88593 6.847 9.7885 5.98944C10.6887 5.13454 13.1879 3.1885 13.1879 3.1885V4.90094C13.1879 4.90094 10.4115 7.23463 9.99693 7.85855C9.58 8.47982 8.32925 14.3951 8.32925 14.3951L0 17.5837Z"
                    fill="#461B1B"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[47.79px] top-[428.71px] absolute"
              >
                <svg
                  width="17"
                  height="10"
                  viewBox="0 0 17 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.50399 0.169008L15.4288 5.27673L0.0429688 8.96094"
                    stroke="#461B1B"
                    stroke-width="0.367472"
                    stroke-miterlimit="10"
                  />
                </svg>
              </div>
              <div
                data-svg-wrapper
                className="left-[148.90px] top-[417.72px] absolute"
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.37201 0.129946L0.580078 8.92188L9.37201 6.92394"
                    stroke="#461B1B"
                    stroke-width="0.367472"
                    stroke-miterlimit="10"
                  />
                </svg>
              </div>
            </div>
          </>
        )}

        {activeTab === "saibless" && (
          <>
            <div className="w-[812px] inline-flex flex-col justify-start items-start gap-6 z-10 ml-48">
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-white text-8xl font-bold font-triplex leading-[114.84px]">
                  Kurikulum SAI BLESS
                </div>
                <div className="self-stretch justify-start text-white text-3xl font-normal font-formata leading-10">
                  Guidance to Discover Your Best
                </div>
              </div>
              <div className="self-stretch p-6 bg-white rounded-2xl shadow-[10px_11px_0px_0px_rgba(208,75,77,0.40)] outline-2 outline-offset-[-2px] inline-flex justify-center items-center gap-2.5">
                <div className="flex-1 justify-start text-custom-biru-SAI-950 text-base font-normal font-formata leading-6">
                  SAI Bless adalah jenjang akhir dari perjalanan belajar di
                  Sekolah Alam Indonesia, fase penting di mana remaja dipandu
                  untuk menemukan jati dirinya dan menyiapkan langkah nyata
                  menuju masa depan. Kurikulum SAI Bless dibangun dari
                  pengalaman lebih dari 11 tahun dalam membentuk generasi muda
                  yang berkarakter mulia, berjiwa kepemimpinan, dan memiliki
                  wawasan bisnis yang relevan dengan tantangan abad ke-21.
                </div>
              </div>
            </div>
            <div className="w-[537.45px] h-[579.93px] absolute right-0 mr-48">
              <Image
                width={1024}
                height={1024}
                alt="header1"
                className="w-80 h-96 left-[20.50px] top-[32.08px] absolute origin-top-left rotate-[-5.94deg] rounded-2xl border-[12px] object-cover border-white"
                src="/kurikulum/header-saibless-1.jpg"
              />
              <Image
                width={1024}
                height={1024}
                alt="header2"
                className="w-72 h-96 left-[252.22px] top-[182.99px] absolute origin-top-left rotate-[9.28deg] rounded-2xl border-[12px] object-cover border-white"
                src="/kurikulum/header-saismp-2.jpg"
              />
              <Image
                width={205}
                height={205}
                src="/kurikulum/sai-bless-decoration.svg"
                alt="SAI BLESS decoration"
                className="w-[205px] h-[205px] left-0 top-[305.99px] absolute"
              />
            </div>
          </>
        )}

        {activeTab === "inclusive" && (
          <>
            <div className="w-[812px] inline-flex flex-col justify-start items-start gap-2 z-10 ml-48">
              <div className="self-stretch justify-start text-[#343142] text-8xl font-bold font-triplex leading-[114.84px]">
                Kurikulum Inclusive
              </div>
              <div className="self-stretch justify-start text-custom-hijau-SAI-950 text-3xl font-normal font-formata leading-10">
                Berdaya dengan yang Dimiliki
              </div>
            </div>
            <Image
              width={1024}
              height={1024}
              alt="inclusive"
              className="size-[465.90px] origin-top-left rotate-[5.33deg] rounded-2xl border-[12px] object-cover border-white absolute right-0 mr-48"
              src="/kurikulum/header-inclusive.jpg"
            />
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
                  <ul className="text-white text-base font-normal font-formata leading-6 list-disc pl-6 space-y-2">
                    <li>
                      Anak adalah individu unik yang belajar melalui interaksi
                      langsung dengan lingkungan.
                    </li>
                    <li>
                      Bermain adalah cara alami anak untuk memahami dunia.
                    </li>
                    <li>
                      Guru berperan sebagai pengamat aktif dan fasilitator
                      pembelajaran, bukan pengisi pengetahuan semata.
                    </li>
                    <li>
                      Lingkungan belajar didesain sebagai ruang yang kaya
                      stimulasi dan mendorong eksplorasi bebas namun terarah.
                    </li>
                  </ul>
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
                  width={3000}
                  height={4000}
                  alt="tkbawah1"
                  className="w-full h-52 object-cover rounded-2xl"
                  src="/kurikulum/bottom-saitk-1.jpg"
                />
                <Image
                  width={4096}
                  height={2731}
                  alt="tkbawah2"
                  className="w-full object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saitk-2.jpg"
                />
              </div>
              <Image
                width={1024}
                height={1024}
                alt="tkbawah3"
                className="w-96 h-[28rem] object-cover rounded-2xl"
                src="/kurikulum/bottom-saitk-3.jpg"
              />
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1024}
                  height={1024}
                  alt="tkbawah4"
                  className="w-full object-cover h-72 rounded-2xl"
                  src="/kurikulum/bottom-saitk-6.jpg"
                />
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={1024}
                    height={1024}
                    alt="tkbawah5"
                    className="w-72 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-saitk-4.jpg"
                  />
                  <Image
                    width={1024}
                    height={1024}
                    alt="tkbawah6"
                    className="w-44 h-32 object-cover object-bottom rounded-2xl"
                    src="/kurikulum/bottom-saitk-5.jpg"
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
          <div className="self-stretch px-56 py-16 inline-flex flex-col justify-start items-start gap-6">
            <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
              Struktur Perkembangan Pembelajaran SAI SD
            </div>
            <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
              Untuk mencapai tujuan “belajar cara belajar”, kurikulum SAI SD
              dirancang dalam tiga fase pembelajaran yang progresif:
            </div>
          </div>

          <div className="self-stretch px-56 py-10 flex flex-col items-center gap-14 relative">
            <div className="absolute left-[44%] rotate-9 transform -translate-x-1/2 top-6 size-10 bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
              <div className="text-custom-hijau-SAI-900 text-2xl font-medium font-formata leading-7">
                1
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-14">
              <Image
                width={1024}
                height={1024}
                alt="3902873"
                className="w-[637px] h-[478px] object-cover object-[center_75%] rounded-2xl"
                src="/kurikulum/body-saisd-1.jpg"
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
                    <ul className="text-neutral-600 text-base font-normal font-formata leading-6 list-disc pl-5">
                      <li>
                        Mengenal rutinitas belajar dan cara berinteraksi di
                        lingkungan sosial
                      </li>
                      <li>
                        Membangun rasa ingin tahu dan kegembiraan dalam
                        mengeksplorasi hal baru
                      </li>
                      <li>Memahami hubungan antara pengalaman dan makna</li>
                    </ul>
                  </div>
                </div>
                <div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Metode Utama
                  </div>
                  <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                    <li>Pembelajaran tematik integratif</li>
                    <li>Outing dan observasi</li>
                    <li>Proyek-proyek sederhana</li>
                    <li>
                      Permainan edukatif yang membangun logika, emosi, dan
                      sosial
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="self-stretch px-56 py-10 flex flex-col items-center gap-14 relative">
            <div className="absolute left-[62%] rotate-9 transform -translate-x-1/2 top-6 size-10 bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
              <div className="text-custom-hijau-SAI-900 text-2xl font-medium font-formata leading-7">
                2
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-14">
              <div className="flex-1 p-6 bg-zinc-100 rounded-2xl inline-flex flex-col justify-start items-start gap-8">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                  <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">
                    Membangun Tradisi Belajar (SD 3–4)
                  </div>
                  <div className="self-stretch justify-start">
                    <span className="text-neutral-600 text-base font-normal font-formata leading-6">
                      Di fase ini, anak mulai mengembangkan kebiasaan belajar
                      yang lebih dalam dan terstruktur. Mereka mulai:
                      <br />
                    </span>
                    <ul className="text-neutral-600 text-base font-normal font-formata leading-6 list-disc pl-5">
                      <li>
                        Mampu menyusun rencana sederhana untuk belajar dan
                        bekerja kelompok
                      </li>
                      <li>
                        Mengembangkan keterampilan bertanya, berpikir kritis,
                        dan refleksi
                      </li>
                      <li>
                        Menyadari hubungan antara ilmu yang dipelajari dan
                        realitas sekitarnya
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Program Unggulan
                  </div>
                  <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                    <li>
                      <span className="font-medium">Journey SD 3:</span>{" "}
                      petualangan tematik bermalam, mengeksplorasi tema
                      pembelajaran secara nyata
                    </li>
                    <li>
                      <span className="font-medium">Discovery SD 4:</span>{" "}
                      perjalanan eksploratif untuk bertemu langsung dengan
                      sumber pengetahuan (alam, tokoh, komunitas)
                    </li>
                  </ul>
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Strategi Pembelajaran
                  </div>
                  <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                    <li>Project-Based Learning lintas mata pelajaran</li>
                    <li>Kolaborasi kelompok kecil</li>
                    <li>Refleksi pasca pengalaman</li>
                  </ul>
                </div>
              </div>
              <Image
                width={4096}
                height={2736}
                alt="body2"
                className="w-[454px] h-[543px] object-cover rounded-2xl"
                src="/kurikulum/body-saisd-2.jpg"
              />
            </div>
          </div>

          <div className="self-stretch px-56 py-10 flex flex-col items-center gap-14 relative">
            <div className="absolute left-[35%] rotate-9 transform -translate-x-1/2 top-6 size-10 bg-custom-hijau-SAI-300 rounded-full flex items-center justify-center">
              <div className="text-custom-hijau-SAI-900 text-2xl font-medium font-formata leading-7">
                3
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-14">
              <Image
                width={3456}
                height={1944}
                alt="body3"
                className="w-96 h-[564px] object-cover rounded-2xl"
                src="/kurikulum/body-saisd-3.jpg"
              />

              <div className="flex-1 p-6 bg-zinc-100 rounded-2xl inline-flex flex-col justify-start items-start gap-8">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                  <div className="self-stretch justify-start text-neutral-600 text-2xl font-medium font-formata leading-7">
                    Membangun Kemandirian Belajar (SD 5–6)
                  </div>
                  <div className="self-stretch justify-start">
                    <span className="text-neutral-600 text-base font-normal font-formata leading-6">
                      Fase ini menyiapkan anak untuk menjadi pembelajar mandiri
                      yang mampu merancang, melaksanakan, dan merefleksikan
                      pembelajarannya sendiri. Anak diberi ruang untuk:
                      <br />
                    </span>
                    <ul className="text-neutral-600 text-base font-normal font-formata leading-6 list-disc pl-5">
                      <li>
                        Memilih minat dan mendalami tema secara lebih dalam
                      </li>
                      <li>
                        Menyusun dan menjalankan proyek secara mandiri atau
                        berkelompok
                      </li>
                      <li>
                        Berlatih menyampaikan gagasan dan hasil pemikirannya
                        kepada komunitas
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="self-stretch p-4 bg-custom-hijau-SAI-500 rounded-lg flex flex-col justify-start items-start gap-4">
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Program Unggulan
                  </div>
                  <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                    <li>
                      <span className="font-medium">Ekspedisi SD 5:</span>{" "}
                      perjalanan intensif 5 hari 4 malam ke taman nasional,
                      belajar dari ekosistem dan budaya secara langsung
                    </li>
                    <li>
                      <span className="font-medium">Simple Research SD 6:</span>{" "}
                      proyek penelitian individu sebagai refleksi 6 tahun
                      belajar di SD
                    </li>
                  </ul>
                  <div className="self-stretch justify-start text-white text-lg font-medium font-formata leading-6">
                    Fokus Pendekatan
                  </div>
                  <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                    <li>Manajemen diri dalam belajar</li>
                    <li>Kemampuan presentasi dan komunikasi ide</li>
                    <li>Penilaian berbasis portofolio dan proses</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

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
              src={"/kurikulum/body-saisd-3.png"}
              className="w-[566px] h-80 rounded-3xl"
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Penilaian yang Autentik
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Penilaian di SAI tidak hanya berfokus pada angka, melainkan
                mengapresiasi proses belajar dan pertumbuhan anak. Evaluasi
                dilakukan melalui:
                <br />
                <br />
                <ul className="list-disc pl-5">
                  <li>Observasi terencana oleh guru</li>
                  <li>Portofolio proyek dan catatan proses</li>
                  <li>Refleksi siswa</li>
                  <li>
                    Selebrasi karya bersama komunitas (guru, teman, orang tua)
                  </li>
                </ul>
              </div>
            </div>

            <div className="self-stretch inline-flex justify-start items-center gap-6">
              <Image
                width={4096}
                height={2731}
                alt="bottom1"
                className="size-96 h-[438px] object-cover rounded-2xl"
                src="/kurikulum/bottom-saisd-1.jpg"
              />
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1616}
                  height={1080}
                  alt="bottom2"
                  className="self-stretch h-72 object-cover rounded-2xl"
                  src="/kurikulum/bottom-saisd-2.jpg"
                />
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={4000}
                    height={3000}
                    alt="bottom3"
                    className="w-72 object-cover h-32 rounded-2xl"
                    src="/kurikulum/bottom-saisd-3.jpg"
                  />
                  <Image
                    width={4096}
                    height={2731}
                    alt="bottom4"
                    className="w-44 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-saisd-4.jpg"
                  />
                </div>
              </div>
              <div className="w-72 inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={4096}
                  height={2735}
                  alt="bottom5"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saisd-5.jpg"
                />
                <Image
                  width={4096}
                  height={2731}
                  alt="bottom6"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saisd-6.jpg"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Sekolah Lanjutan Content */}
      {activeTab === "secondary" && (
        <>
          <div className="self-stretch px-56 py-16 inline-flex justify-start items-start gap-14">
            <div className="flex-1 pl-6 bg-custom-biru-SAI-500 rounded-2xl flex justify-start items-center gap-10">
              <div className="flex-1 py-10 inline-flex flex-col justify-center items-start gap-6">
                <div className="self-stretch justify-start text-white text-3xl font-medium font-formata leading-8">
                  Filosofi Kurikulum SAI SMP
                </div>
                <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                  <li>
                    Remaja dipandang sebagai pribadi yang sedang mencari jati
                    diri, sehingga pendidikan diarahkan untuk memberi ruang
                    eksplorasi, refleksi, dan kontribusi nyata.
                  </li>
                  <li>
                    Belajar tidak sekadar menguasai pengetahuan, melainkan
                    melatih kemandirian, kepemimpinan, dan tanggung jawab
                    sosial.
                  </li>
                  <li>
                    Guru berperan sebagai mentor dan sahabat belajar yang
                    mendampingi proses pencarian arah hidup anak.
                  </li>
                </ul>
              </div>
              <Image
                width={1024}
                height={724}
                alt="filosofi"
                className="w-[843px] h-[456px] object-cover object-left self-stretch rounded-tr-2xl rounded-br-2xl"
                src="/kurikulum/body-saismp-1.jpg"
              />
            </div>
          </div>

          <div className="self-stretch px-28 py-16 bg-custom-biru-SAI-50 flex justify-center items-center">
            <div className="max-w-[1440px] w-full inline-flex flex-col justify-start items-start gap-10">
              <div className="w-[690px] justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Struktur Perkembangan Pembelajaran SL
              </div>
              <SlCarousel />
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Melalui perjalanan ini, anak tidak hanya tumbuh cerdas secara
                akademik, tetapi juga matang dalam karakter, tangguh menghadapi
                tantangan, dan siap menapaki fase berikutnya sebagai generasi
                pemimpin berkarakter mulia.
              </div>
            </div>

            <div className="self-stretch inline-flex justify-start items-center gap-6">
              <Image
                width={4096}
                height={2731}
                alt="bottom1"
                className="size-96 h-[438px] object-cover rounded-2xl"
                src="/kurikulum/bottom-saismp-1.jpg"
              />
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1616}
                  height={1080}
                  alt="bottom2"
                  className="self-stretch h-72 object-cover rounded-2xl"
                  src="/kurikulum/bottom-saismp-2.jpg"
                />
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={4000}
                    height={3000}
                    alt="bottom3"
                    className="w-72 object-cover object-[center_57%] h-32 rounded-2xl"
                    src="/kurikulum/bottom-saismp-3.jpg"
                  />
                  <Image
                    width={4096}
                    height={2731}
                    alt="bottom4"
                    className="w-44 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-saismp-4.jpg"
                  />
                </div>
              </div>
              <div className="w-72 inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={4096}
                  height={2735}
                  alt="bottom5"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saismp-5.jpg"
                />
                <Image
                  width={4096}
                  height={2731}
                  alt="bottom6"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saismp-6.jpg"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* SAI Bless Content */}
      {activeTab === "saibless" && (
        <>
          <div className="self-stretch px-56 py-16 inline-flex justify-start items-start gap-14">
            <div className="flex-1 pl-6 bg-[#E04D6C] rounded-2xl flex justify-start items-center gap-10">
              <div className="flex-1 py-10 inline-flex flex-col justify-center items-start gap-6">
                <div className="self-stretch justify-start text-white text-3xl font-medium font-formata leading-8">
                  Filosofi Kurikulum SAI Bless
                </div>
                <div className="self-stretch justify-start text-white text-base font-normal font-formata leading-6">
                  Kami percaya bahwa proses menuju kedewasaan adalah perjalanan
                  dari dependent (bergantung), menuju independent (mandiri),
                  hingga mencapai interdependent (saling bergantung dan memberi
                  manfaat). Karena itu, pembelajaran di SAI Bless menumbuhkan
                  iman, ilmu, dan amal secara seimbang: iman sebagai dasar
                  nilai, ilmu sebagai bekal berpikir, dan amal sebagai
                  kontribusi nyata bagi masyarakat dan lingkungan.
                </div>
              </div>
              <Image
                width={1024}
                height={724}
                alt="filosofi"
                className="w-[600px] h-[280px] object-cover self-stretch rounded-tr-2xl rounded-br-2xl"
                src="/filosofi-tk.png"
              />
            </div>
          </div>

          <div className="self-stretch px-56 py-16 bg-rose-50 inline-flex justify-start items-start gap-20">
            <div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-6">
              <Image
                width={4000}
                height={3000}
                src={"/kurikulum/body-saibless-1.jpg"}
                alt="saibless"
                className="self-stretch h-80 object-cover rounded-2xl"
              />
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Pendekatan Belajar
              </div>
              <div className="self-stretch text-justify justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Belajar di SAI Bless bukan sekadar aktivitas akademik, tetapi
                sebuah perjalanan personal untuk menemukan potensi terbaik dan
                meraih impian. Setiap siswa—disebut coachee—didampingi oleh
                seorang coach melalui pendekatan individual curriculum dan
                experience-designed learning. Mereka diajak merancang jalur
                belajar sesuai cita-cita, baik untuk melanjutkan pendidikan
                tinggi di universitas terbaik, membangun bisnis, maupun menekuni
                karya sosial.
                <br />
                <br />
                Berbagai sarana mendukung perjalanan ini, seperti Personal
                Branding Canvas, Business Model Canvas, Social Impact Canvas,
                Discovering Me, MBTI dan Talent Mapping, serta personal
                assessment tools lainnya yang membantu siswa memahami diri,
                merancang portofolio, dan menapaki jalur impiannya.
              </div>
            </div>
            <div className="w-96 inline-flex flex-col justify-start items-start gap-6">
              <Image
                width={4000}
                height={3000}
                src={"/kurikulum/body-saibless-2.jpg"}
                alt="saibless"
                className="self-stretch h-80 object-cover rounded-2xl"
              />
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Kebijakan Mutu
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Kebijakan mutu SAI Bless berfokus pada pengembangan siswa
                sebagai individu unik dan berkarakter mulia. Kami menerapkan
                sistem pembelajaran yang fleksibel dan berbasis pengalaman
                nyata, dengan pendampingan holistik, asesmen yang transparan,
                serta keterlibatan komunitas. Dengan cara ini, setiap siswa
                memiliki kesempatan untuk tumbuh, berkembang, dan mewujudkan
                mimpinya.
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-28 py-16 flex flex-col justify-center items-center gap-16">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Puncak Perjalanan: I-Journey
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Puncak dari seluruh proses ini adalah Individual Journey
                (I-Journey)—perjalanan belajar personal yang dirancang sesuai
                minat, cita-cita, dan tujuan hidup siswa. I-Journey menjadi
                ruang refleksi sekaligus lompatan, agar setiap anak benar-benar
                mampu menemukan versi terbaik dirinya (discover your best)
                sekaligus berani mewujudkan impian besarnya (reach your dream).
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-center gap-6">
              <div className="w-72 inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={4032}
                  height={3024}
                  alt="bottom1"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saibless-1.jpg"
                />
                <Image
                  width={4032}
                  height={3024}
                  alt="bottom2"
                  className="self-stretch object-cover h-52 rounded-2xl"
                  src="/kurikulum/bottom-saibless-2.png"
                />
              </div>
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={4032}
                    height={3024}
                    alt="bottom3"
                    className="w-72 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-saibless-3.jpg"
                  />
                  <Image
                    width={3024}
                    height={4032}
                    alt="bottom4"
                    className="w-44 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-saibless-4.jpg"
                  />
                </div>
                <Image
                  width={4096}
                  height={2299}
                  alt="bottom5"
                  className="self-stretch h-72 object-cover rounded-2xl"
                  src="/kurikulum/bottom-saibless-5.jpg"
                />
              </div>
              <Image
                width={3024}
                height={4032}
                alt="bottom6"
                className="w-96 h-[28rem] object-cover rounded-2xl"
                src="/kurikulum/bottom-saibless-6.jpg"
              />
            </div>
            +
          </div>
        </>
      )}

      {/* Inclusive Special Treatment Content */}
      {activeTab === "inclusive" && (
        <>
          <div className="self-stretch px-56 py-16 flex justify-center items-center gap-14">
            <div className="w-full max-w-[1400px] pr-6 bg-[#C72BE3] rounded-2xl flex justify-center items-center gap-6">
              <Image
                width={1024}
                height={724}
                alt="filosofi"
                className="w-[866px] h-[353px] object-cover object-[center_37%] rounded-tl-2xl rounded-bl-2xl"
                src="/kurikulum/body-inclusive-1.jpg"
              />
              <div className="flex-1 inline-flex flex-col justify-center items-center gap-6">
                <div className="self-stretch justify-start text-white text-3xl font-medium font-formata leading-8">
                  Filosofi Dasar
                </div>
                <ul className="self-stretch justify-start text-white text-base font-normal font-formata leading-6 list-disc pl-5">
                  <li>
                    Setiap anak unik dan berhak tumbuh dengan martabat; fokus
                    pada potensi, bukan keterbatasan.
                  </li>
                  <li>
                    Perjalanan belajar: Dependent → Independent →
                    Interdependent, sejalan dengan tumbuh menuju kedewasaan.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="self-stretch px-28 py-16 bg-fuchsia-100 flex justify-center items-center">
            <div className="max-w-[1440px] w-full inline-flex justify-center items-center gap-14">
              <div className="w-[574px] inline-flex flex-col justify-start items-center gap-10">
                <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                  Tujuan Kurikulum (3 Ranah SAI)
                </div>
                <div className="self-stretch inline-flex justify-start items-start gap-6">
                  <div className="flex-1 self-stretch p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                    <div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
                      Ranah Karakter
                    </div>
                    <div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
                      Menguatkan nilai-nilai seperti jujur, tangguh, peduli, dan
                      bertanggung jawab melalui praktik keseharian dan
                      komunitas.
                    </div>
                  </div>
                  <div className="flex-1 self-stretch p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                    <div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
                      Ranah Kepemimpinan
                    </div>
                    <div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
                      Memberi kesempatan anak untuk memimpin kelompok,
                      menyelesaikan konflik, membuat keputusan, dan tampil
                      sebagai kontributor aktif.
                    </div>
                  </div>
                  <div className="flex-1 p-4 bg-[#EECAF7] rounded-2xl inline-flex flex-col justify-center items-start gap-6">
                    <div className="self-stretch justify-start text-[#4B1C44] text-base font-medium font-formata leading-5">
                      Ranah Keterampilan Berpikir
                    </div>
                    <div className="self-stretch justify-start text-[#4B1C44] text-xs font-normal font-formata leading-4">
                      Melatih keterampilan berpikir kritis, kreatif, reflektif,
                      dan sistematis melalui eksplorasi dan penyelesaian masalah
                      nyata.
                    </div>
                  </div>
                </div>
              </div>
              <Image
                width={500}
                height={500}
                alt="bocah"
                className="w-[700px] h-auto object-contain -mt-50"
                src="/ist-bocah.png"
              />
            </div>
          </div>

          <div className="self-stretch h-[597px] pr-28 inline-flex justify-start items-center gap-14 overflow-hidden">
            <Image
              width={1024}
              height={1024}
              alt="ist-body"
              className="w-[45vw] block object-cover"
              src="/ist-body.png"
            />
            <div className="flex-1 py-10 inline-flex flex-col justify-start items-start gap-8">
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                  Prinsip Inklusif & Akses
                </div>
                <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                  Zero-reject policy; lingkungan paling inklusif (Least
                  Restrictive Environment).
                  <br />
                  Universal Design for Learning (UDL) dan akomodasi wajar
                  (waktu, materi, alat bantu).
                  <br />
                  Anti-stigma, etika, dan keselamatan (safeguarding) sebagai
                  standar mutu.
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                  Pendekatan Belajar
                </div>
                <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                  Kurikulum reguler yang disesuaikan menjadi Individual
                  Educational Plan (IEP).
                  <br />
                  Strategi aktif & berbasis pengalaman (projek, alam, komunitas)
                  dengan penyesuaian kebutuhan.
                  <br />
                  Guru, terapis, dan orang tua bekerja bersama sebagai tim
                  pendamping holistik.
                  <br />
                  Play-/Nature-based untuk dasar; project-based yang diadaptasi
                  untuk level lanjut (tujuan kecil, tugas terstruktur).
                </div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-[1440px] mx-auto px-8 md:px-16 lg:px-28 py-16 flex flex-col justify-start items-start gap-16">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch justify-start text-neutral-600 text-3xl font-medium font-formata leading-8">
                Kebijakan Mutu
              </div>
              <div className="self-stretch justify-start text-neutral-600 text-base font-normal font-formata leading-6">
                Pembelajaran inklusif di SAI berfokus pada pengalaman nyata,
                asesmen transparan, dan keterlibatan komunitas. Tujuannya
                sederhana: memastikan setiap anak benar-benar berdaya dengan
                yang dimiliki dan memiliki kesempatan untuk tumbuh sesuai
                fitrahnya.
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-center gap-6">
              <div className="w-72 inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={4096}
                  height={2735}
                  alt="inclusive1"
                  className="self-stretch h-52 rounded-2xl object-cover"
                  src="/kurikulum/bottom-inclusive-1.png"
                />
                <Image
                  width={4096}
                  height={2731}
                  alt="inclusive2"
                  className="self-stretch h-52 rounded-2xl object-cover"
                  src="/kurikulum/bottom-inclusive-2.png"
                />
              </div>
              <Image
                width={4096}
                height={2731}
                alt="inclusive3"
                className="size-96 h-[438px] object-cover rounded-2xl"
                src="/kurikulum/bottom-inclusive-3.jpg"
              />
              <div className="w-[486px] inline-flex flex-col justify-start items-start gap-6">
                <Image
                  width={1616}
                  height={1080}
                  alt="inclusive4"
                  className="self-stretch h-72 object-cover rounded-2xl"
                  src="/kurikulum/bottom-inclusive-4.png"
                />
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                  <Image
                    width={4000}
                    height={3000}
                    alt="inclusive5"
                    className="w-72 object-cover h-32 rounded-2xl"
                    src="/kurikulum/bottom-inclusive-5.png"
                  />
                  <Image
                    width={4096}
                    height={2731}
                    alt="inclusive6"
                    className="w-44 h-32 object-cover rounded-2xl"
                    src="/kurikulum/bottom-inclusive-6.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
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
