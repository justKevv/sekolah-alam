"use client";

import GalleryCarousel, {
  type GalleryImage,
} from "@/components/GalleryCarousel";
import { PortableText } from "next-sanity";
import { useState } from "react";
import type { ComponentProps } from "react";

export type PortableTextValue = NonNullable<
  ComponentProps<typeof PortableText>["value"]
>;

export type ProgramPost = {
  _id: string;
  name?: string;
  title?: string;
  description?: PortableTextValue;
  gallery?: GalleryImage[];
};

type ProgramContentProps = {
  posts: ProgramPost[];
};

export default function ProgramContent({ posts }: ProgramContentProps) {
  const [activePostId, setActivePostId] = useState(posts[0]?._id ?? "");
  const activePost = posts.find((post) => post._id === activePostId) ?? posts[0];

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
      <div className="max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row items-start justify-center pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
        {posts.length > 0 && (
          <div className="shrink-0 px-4 sm:px-6 pb-6 sm:pb-8 md:pl-10 md:pr-15 md:pb-0">
            <div className="w-full lg:w-52 px-3 sm:px-4 py-4 sm:py-5 md:py-6 bg-[#E6F5FF] rounded-xl sm:rounded-2xl flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-3">
                {posts.map((post) => {
                  const label = post.name || post.title || "Untitled program";
                  const isActive = activePost?._id === post._id;

                  return (
                    <button
                      key={post._id}
                      type="button"
                      onClick={() => setActivePostId(post._id)}
                      className={`w-full p-2 sm:p-3 rounded-lg inline-flex justify-start items-center gap-2 sm:gap-2.5 transition-colors cursor-pointer hover:bg-custom-biru-SAI-400/20 ${
                        isActive ? "bg-custom-biru-SAI-400" : "bg-transparent"
                      }`}
                    >
                      <div
                        className={`flex-1 text-left text-xs sm:text-sm md:text-base font-formata leading-4 sm:leading-5 ${
                          isActive
                            ? "text-custom-biru-SAI-950 font-medium"
                            : "text-stone-500 font-normal"
                        }`}
                      >
                        {label}
                      </div>
                      {isActive && (
                        <div className="relative shrink-0" aria-hidden="true">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3.85 0.5 10 6.65c.2.2.2.5 0 .7l-6.15 6.15"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="min-w-0 px-4 sm:px-6 md:pr-20 w-full lg:flex-1">
          {activePost ? (
            <div className="w-full flex flex-col justify-start items-start">
              {activePost.name && (
                <div className="text-neutral-400 text-xs sm:text-sm md:text-base lg:text-lg font-medium font-formata leading-5 sm:leading-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                  {activePost.name}
                </div>
              )}

              {activePost.title && (
                <div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
                  {activePost.title}
                </div>
              )}

              {activePost.description && (
                <div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
                  <PortableText
                    value={activePost.description}
                    components={{
                      block: {
                        normal: ({ children }) => (
                          <p className="mb-6 last:mb-0">{children}</p>
                        ),
                      },
                    }}
                  />
                </div>
              )}

              {activePost.gallery && activePost.gallery.length > 0 && (
                <GalleryCarousel
                  images={activePost.gallery.filter((image) => image.url)}
                />
              )}
            </div>
          ) : (
            <div className="text-neutral-600 text-base sm:text-lg font-formata">
              No programs available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
