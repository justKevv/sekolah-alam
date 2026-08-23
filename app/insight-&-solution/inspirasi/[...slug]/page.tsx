"use client";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import ContentDetailLayout from "@/components/ContentDetailLayout";
import { PortableText } from "next-sanity";
import Image from "next/image";
import { useEffect, useState } from "react";

type PortableTextBlock = {
  _type: string;
  _key: string;
  style?: string;
  children?: Array<{
    _type: string;
    _key: string;
    text: string;
    marks: string[];
  }>;
  markDefs: Array<{ _type: string; _key: string; [key: string]: unknown }>;
};

const portableTextComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-neutral-700 text-base sm:text-lg font-normal font-formata leading-7 sm:leading-8 mb-4 last:mb-0">
        {children}
      </p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-custom-jingga-SAI-500 bg-orange-50 px-4 py-3 my-6 italic text-neutral-600">
        {children}
      </blockquote>
    ),
  },
  marks: {
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-bold">{children}</strong>
    ),
  },
};

export default function Page() {
  const [title, setTitle] = useState<string | null>(null);
  const [body, setBody] = useState<PortableTextBlock[] | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    const storedTitle = localStorage.getItem("articleTitle");
    const storedBody = localStorage.getItem("articleBody");
    const storedDate = localStorage.getItem("articleDate");
    const storedImage = localStorage.getItem("articleImage");

    setTitle(storedTitle);
    setDate(storedDate);
    setImage(storedImage);

    if (storedBody) {
      setBody(JSON.parse(storedBody));
    }
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar
        color="bg-custom-navbar-white"
        opacity={100}
        activeTextColor="text-custom-navbar-text-grey"
        svgStrokeColor="#5B5B5B"
      />

      <ContentDetailLayout
        title={title}
        date={date}
        backLabel="Kembali ke daftar artikel"
      >
        <div className="w-full h-auto sm:h-64 md:h-80 lg:h-[456px] py-2 sm:py-4 md:py-6 lg:py-10 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-lg sm:rounded-2xl inline-flex justify-center items-center gap-6 sm:gap-10 overflow-hidden mb-6">
          {image ? (
            <Image
              width={1600}
              height={1200}
              alt={title || "Content image"}
              className="w-full h-full object-cover rounded-lg"
              src={image}
            />
          ) : (
            <div className="w-full h-full bg-neutral-200 rounded-lg flex items-center justify-center">
              <span className="text-neutral-500">Loading image...</span>
            </div>
          )}
        </div>

        {body ? (
          <PortableText value={body} components={portableTextComponents} />
        ) : (
          <span>Loading...</span>
        )}
      </ContentDetailLayout>

      <Footer />
    </div>
  );
}
