"use client";

import ActivityModal from "@/components/ActivityModal";
import type { GalleryImage } from "@/components/GalleryCarousel";
import Image from "next/image";
import { useState } from "react";

export type KegiatanActivity = {
  _key: string;
  dateAdded?: string;
  title?: string;
  description?: string;
  images?: GalleryImage[];
};

export type KegiatanContentData = {
  yangAkanDatang?: {
    images?: GalleryImage[];
  };
  kegiatanTerlaksana?: KegiatanActivity[];
};

type KegiatanContentProps = {
  content: KegiatanContentData | null;
};

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const datePart = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  const timePart = `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;

  return `${datePart}, ${timePart}`;
}

export default function KegiatanContent({ content }: KegiatanContentProps) {
  const [selectedActivity, setSelectedActivity] =
    useState<KegiatanActivity | null>(null);
  const [upcomingIndex, setUpcomingIndex] = useState(0);

  const upcomingImages =
    content?.yangAkanDatang?.images?.filter((image) => image.url) ?? [];
  const activities = content?.kegiatanTerlaksana ?? [];

  return (
    <>
      <div className="w-full flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-20">
        <div className="w-full max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-10 sm:gap-12 md:gap-16">
          <section className="w-full flex flex-col justify-start items-start gap-6">
            <h2 className="w-full text-neutral-600 text-xl sm:text-2xl font-medium font-formata leading-7">
              Yang Akan Datang
            </h2>

            {upcomingImages.length > 0 ? (
              <div className="relative w-full px-2.5 pt-2.5 pb-4 bg-neutral-200 rounded-2xl outline-1 outline-offset-[-1px] outline-stone-300 flex flex-col justify-start items-start gap-1">
                <Image
                  width={1080}
                  height={867}
                  src={upcomingImages[upcomingIndex].url}
                  alt={upcomingImages[upcomingIndex].alt || "Upcoming activity"}
                  className="w-full h-full aspect-video sm:aspect-1180/442 rounded-lg object-cover"
                />

                {upcomingImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setUpcomingIndex((index) =>
                          index === 0 ? upcomingImages.length - 1 : index - 1,
                        )
                      }
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 size-10 sm:size-12 md:size-16 bg-white/70 hover:bg-white/90 rounded-full inline-flex justify-center items-center transition-colors"
                      aria-label="Previous slide"
                    >
                      <span className="text-3xl sm:text-4xl md:text-5xl text-custom-biru-SAI-950">
                        ‹
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setUpcomingIndex(
                          (index) => (index + 1) % upcomingImages.length,
                        )
                      }
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 size-10 sm:size-12 md:size-16 bg-white/70 hover:bg-white/90 rounded-full inline-flex justify-center items-center transition-colors"
                      aria-label="Next slide"
                    >
                      <span className="text-3xl sm:text-4xl md:text-5xl text-custom-biru-SAI-950">
                        ›
                      </span>
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
                Belum ada kegiatan yang akan datang.
              </div>
            )}
          </section>

          <section className="w-full flex flex-col justify-start items-start gap-6">
            <h2 className="w-full text-neutral-600 text-xl sm:text-2xl font-medium font-formata leading-7">
              Kegiatan Terlaksana
            </h2>

            {activities.length > 0 ? (
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {activities.map((activity) => (
                  <ActivityCard
                    key={activity._key}
                    activity={activity}
                    onClick={() => setSelectedActivity(activity)}
                  />
                ))}
              </div>
            ) : (
              <div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
                Belum ada kegiatan yang terlaksana.
              </div>
            )}
          </section>
        </div>
      </div>

      <ActivityModal
        isOpen={selectedActivity !== null}
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </>
  );
}

type ActivityCardProps = {
  activity: KegiatanActivity;
  onClick: () => void;
};

function ActivityCard({ activity, onClick }: ActivityCardProps) {
  const coverImage = activity.images?.[0];

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative w-full h-44 overflow-hidden px-2.5 py-1.5 bg-neutral-700 rounded-lg shadow-[2.5px_2.5px_0px_0px_rgba(169,169,169,1)] hover:shadow-[2.5px_2.5px_0px_0px_rgba(100,100,100,1)] transition-shadow cursor-pointer text-left"
    >
      {coverImage?.url && (
        <Image
          src={coverImage.url}
          alt={coverImage.alt || activity.title || "Activity image"}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 from-35% to-black/80 to-86%" />
      <div className="absolute inset-x-2.5 bottom-1.5 p-2.5 flex flex-col gap-2">
        {activity.dateAdded && (
          <span className="text-white text-[9px] font-normal font-formata leading-3">
            {formatDateTime(activity.dateAdded)}
          </span>
        )}
        {activity.title && (
          <span className="text-white text-base font-medium font-formata leading-5">
            {activity.title}
          </span>
        )}
      </div>
    </button>
  );
}
