"use client";

import { useState } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageHeader from "@/components/page-header/PageHeader";
import Image from "next/image";
import ActivityModal from "@/components/ActivityModal";

interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  mainImage: string;
  thumbnailImages: string[];
  description?: string;
}

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    null,
  );

  const activities: Activity[] = [
    {
      id: "1",
      title: "Hari Mental & Keberanian: Aktivitas outbound",
      date: "24 Januari 2026",
      time: "13:02",
      mainImage: "https://placehold.co/1064x644",
      thumbnailImages: [
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
      ],
      description:
        "Kegiatan outbound yang mengembangkan keterampilan mental dan keberanian peserta didik melalui berbagai aktivitas kelompok yang menantang.",
    },
    {
      id: "2",
      title: "Konsep Bangunan Sekolah Alam Indonesia",
      date: "24 Januari 2026",
      time: "13:02",
      mainImage: "https://placehold.co/1064x644",
      thumbnailImages: [
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
      ],
      description:
        "Pengenalan konsep dan filosofi bangunan sekolah alam di Indonesia sebagai penunjang pembelajaran yang holistik.",
    },
    {
      id: "3",
      title: "Melepas Penyu di Laut Selatan",
      date: "24 Januari 2026",
      time: "13:02",
      mainImage: "https://placehold.co/1064x644",
      thumbnailImages: [
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
      ],
      description:
        "Program konservasi laut dengan melepaskan penyu kembali ke habitatnya di Laut Selatan sebagai bagian dari edukasi lingkungan.",
    },
    {
      id: "4",
      title: "Orang Tua Bersepeda",
      date: "24 Januari 2026",
      time: "13:02",
      mainImage: "https://placehold.co/1064x644",
      thumbnailImages: [
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
        "https://placehold.co/248x172",
      ],
      description:
        "Kegiatan bersama orang tua peserta didik dengan bersepeda untuk meningkatkan bonding keluarga dan kesehatan.",
    },
  ];

  const handleActivityClick = (activity: Activity) => {
    setSelectedActivity(activity);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedActivity(null), 300);
  };

  const ActivityCard = ({ activity }: { activity: Activity }) => (
    <button
      onClick={() => handleActivityClick(activity)}
      className="w-full h-44 px-2.5 py-1.5 bg-gradient-to-b from-black/0 from-35% to-black/80 to-86% rounded-lg shadow-[2.5px_2.5px_0px_0px_rgba(169,169,169,1.00)] shadow-[6px_6px_0px_0px_rgba(149,149,149,0.40)] inline-flex flex-col justify-end items-start gap-2.5 hover:shadow-[2.5px_2.5px_0px_0px_rgba(100,100,100,1.00)] hover:shadow-[6px_6px_0px_0px_rgba(80,80,80,0.60)] transition-shadow cursor-pointer"
      data-state="Default"
    >
      <div className="w-full p-2.5 flex flex-col justify-center items-start gap-2">
        <div className="w-full inline-flex justify-start items-center gap-1">
          <div data-svg-wrapper className="relative">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_40000001_5410)">
                <path
                  d="M6.16286 6.42491C6.08786 6.42491 5.90869 6.42491 5.62119 6.39158L5.70869 6.19158C5.80114 5.99658 5.87373 5.79278 5.92536 5.58325C5.94221 5.50599 5.94001 5.42579 5.91896 5.34957C5.89791 5.27336 5.85864 5.2034 5.80453 5.14575C5.66498 5.02967 5.49359 4.9585 5.31286 4.94158C4.98369 4.89574 4.57119 4.97491 4.32953 4.94158C4.14827 4.90712 3.96287 4.9001 3.77953 4.92075C3.70869 4.95408 3.65453 5.11658 3.85036 5.16658C3.95453 5.19158 4.21286 5.22491 4.30869 5.23741C4.50869 5.26241 4.83369 5.26658 5.11703 5.31241C5.26286 5.33741 5.50453 5.44158 5.48786 5.50825C5.44619 5.65825 5.30869 5.96658 5.28369 6.04158L5.17536 6.35408H4.95869C4.06286 6.38741 4.03369 6.42908 3.96286 6.58741C3.89203 6.74575 4.90869 6.79991 4.95036 6.80408H5.02119L4.64619 7.88741C4.63416 7.92167 4.63617 7.95931 4.65178 7.99209C4.66739 8.02488 4.69534 8.05016 4.72953 8.06241C4.76268 8.07451 4.79928 8.07298 4.8313 8.05814C4.86333 8.0433 4.88816 8.01636 4.90036 7.98325L5.41703 6.80825C5.62535 6.79409 5.83265 6.76765 6.03786 6.72908C6.09065 6.72327 6.14247 6.71066 6.19203 6.69158C6.26703 6.64991 6.28369 6.59991 6.27953 6.55825C6.27978 6.52559 6.26804 6.49398 6.24654 6.4694C6.22504 6.44482 6.19526 6.42899 6.16286 6.42491Z"
                  fill="white"
                />
                <path
                  d="M6.56734 1.61286C6.52028 1.92877 6.5547 2.25148 6.66734 2.55036C6.74265 2.6969 6.86895 2.81084 7.02245 2.8707C7.17595 2.93057 7.34604 2.93222 7.50067 2.87536C7.60586 2.84988 7.70297 2.79836 7.78305 2.72556C7.86314 2.65275 7.92364 2.56099 7.95901 2.45869C8.02715 2.22488 8.05256 1.98069 8.03401 1.73786V1.59619V1.12953C8.04023 1.03727 8.02631 0.944764 7.99322 0.858425C7.96012 0.772086 7.90864 0.69398 7.84234 0.629525C7.62021 0.478838 7.34929 0.417805 7.08401 0.458692C7.06615 0.458133 7.04836 0.46117 7.0317 0.46762C7.01504 0.47407 6.99985 0.483803 6.98702 0.49624C6.97419 0.508677 6.964 0.523565 6.95704 0.540019C6.95008 0.556474 6.9465 0.574159 6.94651 0.592025C6.93628 0.566332 6.91726 0.545106 6.89284 0.532132C6.86842 0.519159 6.84019 0.515282 6.81317 0.521192C6.78593 0.528818 6.76101 0.54309 6.74065 0.562726C6.72029 0.582361 6.70512 0.606746 6.69651 0.633692C6.67167 0.779525 6.6619 0.927526 6.66734 1.07536L6.60901 1.32953C6.58729 1.42265 6.57335 1.51742 6.56734 1.61286ZM6.91317 1.44203C6.91317 1.44203 6.97984 0.667025 6.97984 0.637858C6.99035 0.662376 7.00776 0.683309 7.02995 0.698106C7.05215 0.712902 7.07817 0.720923 7.10484 0.721192C7.47984 0.721192 7.63817 0.792025 7.67984 0.937858C7.69337 1.20296 7.67519 1.46873 7.62567 1.72953C7.62681 1.89084 7.60862 2.0517 7.57151 2.20869C7.54234 2.30869 7.50484 2.40869 7.40067 2.43369C7.36002 2.45211 7.31577 2.46122 7.27114 2.46036C7.22652 2.45951 7.18265 2.44871 7.14273 2.42875C7.10281 2.40879 7.06785 2.38017 7.04039 2.34499C7.01293 2.3098 6.99367 2.26893 6.98401 2.22536C6.91778 1.96987 6.89385 1.70525 6.91317 1.44203Z"
                  fill="white"
                />
                <path
                  d="M3.56266 1.48337C3.56266 1.52503 3.59182 1.5667 3.75432 1.58337C3.98766 1.58337 4.08766 1.65837 4.40849 1.67503H4.93349H5.45432C5.74182 1.67503 5.91682 1.65003 6.20849 1.6292C6.34599 1.6292 6.45432 1.36253 6.27099 1.3167C5.95432 1.3042 5.73766 1.25003 5.41682 1.25003H4.58349C4.32584 1.24918 4.06839 1.26449 3.81266 1.29587C3.63766 1.30837 3.55849 1.42087 3.56266 1.48337Z"
                  fill="white"
                />
                <path
                  d="M9.58353 1.69597C9.44292 1.54301 9.25782 1.43807 9.05436 1.39597C8.86154 1.34497 8.66177 1.32528 8.4627 1.33764C8.16686 1.37931 8.24603 1.58347 8.4002 1.58347C8.5398 1.58207 8.67925 1.59323 8.81686 1.61681C9.02471 1.63165 9.21945 1.72381 9.3627 1.87514C9.45979 2.06988 9.51514 2.28276 9.5252 2.50014C9.56686 2.82514 9.6002 3.24597 9.62103 3.70847C9.00853 3.70847 7.77936 3.65847 6.4002 3.63347H4.9877H3.5752C2.08353 3.64597 0.787696 3.69597 0.379363 3.71264C0.376719 3.08399 0.440969 2.45685 0.57103 1.84181C0.612018 1.76656 0.672115 1.70345 0.745265 1.65882C0.818415 1.6142 0.902034 1.58965 0.987696 1.58764C1.16075 1.54553 1.33899 1.52869 1.51686 1.53764C1.54042 1.53359 1.56207 1.52214 1.57867 1.50495C1.59528 1.48777 1.60599 1.46574 1.60924 1.44207C1.61249 1.41839 1.60811 1.39429 1.59675 1.37327C1.58538 1.35225 1.56762 1.33539 1.54603 1.32514C1.28791 1.26922 1.02081 1.26922 0.762697 1.32514C0.660456 1.34974 0.56522 1.39746 0.484317 1.46464C0.403414 1.53182 0.339 1.61666 0.29603 1.71264C0.13353 2.09597 -0.0331368 4.21264 0.00436315 6.08764C0.0335298 7.45014 0.19603 8.67097 0.49603 9.03764C0.716863 9.3043 1.29186 9.4543 2.01686 9.51264C3.14603 9.58764 4.64603 9.46264 5.42103 9.46264C6.3943 9.49346 7.36855 9.46145 8.3377 9.3668C8.77459 9.32885 9.19953 9.2042 9.5877 9.00014C9.70076 8.90429 9.77607 8.77138 9.8002 8.62514C9.94855 7.7695 10.0155 6.90174 10.0002 6.03347C10.0002 4.1668 9.84603 2.00431 9.58353 1.69597ZM9.47936 8.13764C9.45614 8.32049 9.40994 8.49968 9.34186 8.67097C8.87559 8.86614 8.37643 8.97078 7.87103 8.9793C6.89603 9.05847 5.82103 9.02097 5.42103 9.02097C4.65436 9.02097 3.16686 9.15014 2.04603 9.08347C1.47103 9.05014 0.99603 8.9918 0.82103 8.78347C0.537696 8.4543 0.416863 7.33347 0.379363 6.09597C0.351663 5.38379 0.348883 4.67085 0.37103 3.95847C0.787696 3.95847 2.05853 4.02514 3.5752 4.0543H4.9877H6.4002C7.7877 4.0293 9.02103 3.99181 9.62936 3.97514C9.62936 4.3918 9.6502 4.86264 9.62936 5.32097C9.63771 6.26206 9.58762 7.20276 9.47936 8.13764Z"
                  fill="white"
                />
                <path
                  d="M2.61343 2.2401C2.56854 2.7072 2.61409 3.17857 2.7476 3.62843C2.85303 3.83359 3.02985 3.9931 3.24475 4.07691C3.45965 4.16072 3.69778 4.16304 3.91427 4.08343C4.06283 4.04913 4.20021 3.97759 4.31349 3.87554C4.42677 3.77349 4.51221 3.64429 4.56177 3.5001C4.66098 3.16951 4.69661 2.82312 4.66676 2.47926V1.86093V1.6276C4.6747 1.49851 4.65485 1.36923 4.60856 1.24848C4.56227 1.12772 4.49062 1.0183 4.39843 0.927596C4.0885 0.714051 3.70893 0.626456 3.33676 0.682596C3.28571 0.682596 3.23675 0.702877 3.20065 0.738978C3.16455 0.775078 3.14426 0.824041 3.14426 0.875096C3.12995 0.839125 3.10332 0.809409 3.06914 0.791246C3.03495 0.773083 2.99542 0.767655 2.9576 0.775929C2.91946 0.786606 2.88457 0.806587 2.85607 0.834077C2.82756 0.861567 2.80632 0.895706 2.79427 0.933429C2.75047 1.12502 2.72508 1.32035 2.71843 1.51676L2.65427 1.82593V1.9776L2.61343 2.2401ZM3.09177 2.07093C3.09177 2.07093 3.1851 0.991762 3.1851 0.945096C3.19823 0.980967 3.22205 1.01195 3.25334 1.03385C3.28464 1.05576 3.3219 1.06754 3.3601 1.0676C3.8851 1.0676 4.10676 1.16676 4.1651 1.37093C4.18212 1.74231 4.1547 2.11439 4.08343 2.47926C4.08394 2.70504 4.0585 2.93013 4.0076 3.1501C3.9726 3.28426 3.9201 3.42426 3.77426 3.45926C3.71735 3.48504 3.65539 3.4978 3.59292 3.4966C3.53045 3.4954 3.46903 3.48028 3.41314 3.45234C3.35726 3.42439 3.30831 3.38433 3.26987 3.33507C3.23142 3.28581 3.20446 3.2286 3.19093 3.1676C3.09715 2.81009 3.06364 2.43946 3.09177 2.07093Z"
                  fill="white"
                />
              </g>
              <defs>
                <clipPath id="clip0_40000001_5410">
                  <rect width="10" height="10" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="justify-start text-white text-[9px] font-normal font-formata leading-3">
            {activity.date}, {activity.time}
          </div>
        </div>
        <div className="w-full justify-start text-white text-base font-medium font-formata leading-5">
          {activity.title}
        </div>
      </div>
    </button>
  );

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />

      <PageHeader
        title="Kegiatan"
        backgroundColor="bg-custom-biru-SAI-700"
        decorationColor="custom-biru-SAI-600"
      />

      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-60 py-6 sm:py-8 md:py-10 flex flex-col justify-start items-start gap-6">
        <div className="w-full justify-start text-neutral-600 text-xl sm:text-2xl font-medium font-formata leading-7">
          Yang Akan Datang
        </div>
        <div className="relative w-full px-2.5 pt-2.5 pb-4 bg-neutral-200 rounded-2xl outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1">
          <Image
            width={1080}
            height={867}
            alt="vjfkjr"
            className="w-full h-full aspect-video sm:aspect-[1180/442] rounded-lg"
            src="/kegiatan-1.png"
          />

          {/* Previous Button */}
          <button
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 size-10 sm:size-12 md:size-16 bg-white/70 hover:bg-white/90 rounded-full inline-flex justify-center items-center transition-colors"
            aria-label="Previous slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"
            >
              <path
                d="M40 48L24 32L40 16"
                stroke="var(--Primary-Biru-SAI-Biru-SAI-950, #07294A)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Next Button */}
          <button
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 size-10 sm:size-12 md:size-16 bg-white/70 hover:bg-white/90 rounded-full inline-flex justify-center items-center transition-colors"
            aria-label="Next slide"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"
            >
              <path
                d="M24 48L40 32L24 16"
                stroke="var(--Primary-Biru-SAI-Biru-SAI-950, #07294A)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-60 py-6 sm:py-8 md:py-10 flex flex-col justify-start items-start gap-6">
        <div className="w-full justify-start text-neutral-600 text-xl sm:text-2xl font-medium font-formata leading-7">
          Kegiatan Terlaksana
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="self-stretch inline-flex flex-col justify-start items-center gap-2.5">
          <div className="px-8 py-3.5 bg-orange-500 rounded-3xl shadow-[0px_2px_5px_0px_rgba(0,0,0,0.16)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
            <button className="w-40 h-3.5 text-center justify-center text-white text-xs font-medium font-formata leading-4 hover:opacity-90 transition-opacity">
              Lebih Banyak
            </button>
          </div>
        </div>
      </div>

      <Footer />

      <ActivityModal
        isOpen={isModalOpen}
        activity={selectedActivity}
        onClose={handleCloseModal}
      />
    </div>
  );
}
