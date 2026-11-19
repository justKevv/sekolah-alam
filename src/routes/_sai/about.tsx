import Navbar from '#/components/sai/Navbar'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start';
import ScrollBackground, {
  type ScrollBackgroundSection,
} from "#/components/sai/ScrollBackground";
import type { SanityImageObject } from "@sanity/image-url";
import { sanityClient, urlFor } from "#/lib/sanity/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

type AboutPerson = {
  _key?: string;
  name?: string;
  jobTitle?: string;
  subtitle?: string;
  image?: (SanityImageObject & { alt?: string }) | null;
};

type AboutSection = {
  _key?: string;
  title?: string;
  people?: (AboutPerson | null)[] | null;
};

type AboutPageContent = {
  sections?: (AboutSection | null)[] | null;
};

const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  sections[]{
    _key,
    title,
    people[]{
      _key,
      name,
      jobTitle,
      subtitle,
      image {
        asset,
        crop,
        hotspot,
        alt
      }
    }
  }
}`;

const getAboutPage = createServerFn({ method: "GET" }).handler(() =>
  sanityClient.fetch<AboutPageContent | null>(ABOUT_PAGE_QUERY),
);

export const Route = createFileRoute('/_sai/about')({
  staticData: { hideFooter: true },
  loader: () => getAboutPage(),
  head: () => ({
    meta: [
      { title: "Tentang Kami | Sekolah Alam Indonesia" },
      {
        name: "description",
        content:
          "Kenali Sekolah Alam Indonesia, perjalanan, nilai, dan pendekatan pendidikan yang menumbuhkan generasi berkarakter melalui alam dan pengalaman.",
      },
    ],
  }),
  component: RouteComponent,
})

const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

const ABOUT_1_SECTION = "about-1";
const ABOUT_2_SECTION = "about-2";
const ABOUT_3_SECTION = "about-3";
const ABOUT_4_SECTION = "about-4";
const bgSection = (id: string) => `[data-bg-section="${id}"]`;

const SCROLL_BACKGROUNDS: ScrollBackgroundSection[] = [
  {
    trigger: bgSection(ABOUT_1_SECTION),
    background: "linear-gradient(to bottom, #08B3D5 41%, #87E7F7 98%)",
    start: "top 80%",
    end: "top 20%",
  },
  {
    trigger: bgSection(ABOUT_2_SECTION),
    background: "linear-gradient(to bottom, #7EDFF0 0%, #EEFCFF 46%)",
    start: "top 80%",
    end: "top 20%",
  },
];

function RouteComponent() {
  const aboutPage = Route.useLoaderData();
  const cloud9Ref = useRef<HTMLImageElement>(null);
  const mountainRef = useRef<HTMLDivElement>(null);
  const mountain1ImageRef = useRef<HTMLImageElement>(null);
  const mountain2ImageRef = useRef<HTMLImageElement>(null);
  const milestoneSectionRef = useRef<HTMLElement>(null);
  const milestoneImageRef = useRef<HTMLImageElement>(null);
  const stickyMountainRef = useRef<HTMLImageElement>(null);
  const orangeValuesRef = useRef<HTMLDivElement>(null);
  const greenValuesRef = useRef<HTMLDivElement>(null);
  const imanRef = useRef<HTMLHeadingElement>(null);
  const ihsanRef = useRef<HTMLHeadingElement>(null);
  const about4SectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(greenValuesRef.current, { autoAlpha: 0 });
      gsap.set(ihsanRef.current, { autoAlpha: 0 });
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
    // The mountain travels in two chained legs: about-2 slides it into place,
    // about-3 slides it out again. It holds its midpoint in the gap between
    // the two sections, so both legs share the same midpoint values.
    const mountainMidX = px(150);
    const mountainMidY = px(450);

    gsap.fromTo(
      cloud9Ref.current,
      { x: 0, y: 0, scale: 1 },
      {
        x: px(500),
        y: px(-600),
        scale: 2,
        ease: "none",
        scrollTrigger: {
          trigger: bgSection(ABOUT_2_SECTION),
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      mountainRef.current,
      { x: 0, y: 0 },
      {
        x: mountainMidX,
        y: mountainMidY,
        ease: "none",
        scrollTrigger: {
          trigger: bgSection(ABOUT_2_SECTION),
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      mountainRef.current,
      { x: mountainMidX, y: mountainMidY },
      {
        x: px(-275),
        y: px(60),
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: bgSection(ABOUT_3_SECTION),
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      mountain1ImageRef.current,
      { opacity: 1 },
      {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: bgSection(ABOUT_3_SECTION),
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      mountain2ImageRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: bgSection(ABOUT_3_SECTION),
          start: "top 85%",
          end: "top 55%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );

    const milestoneSection = milestoneSectionRef.current;
    const milestoneImage = milestoneImageRef.current;
    const about4Section = about4SectionRef.current;
    if (milestoneSection && milestoneImage && about4Section) {
      const getHorizontalDistance = () =>
        Math.max(
          0,
          milestoneImage.offsetLeft +
          milestoneImage.offsetWidth -
            milestoneSection.clientWidth,
        );
      let stickyMountainActive = false;
      const syncStickyMountain = (trigger: ScrollTrigger) => {
        const source = mountain2ImageRef.current;
        const stickyMountain = stickyMountainRef.current;
        if (!source || !stickyMountain) return;

        const rect = source.getBoundingClientRect();
        stickyMountainActive = true;
        gsap.set(stickyMountain, {
          position: "fixed",
          left: rect.left,
          top: rect.top + window.scrollY - trigger.start,
          width: rect.width,
          height: rect.height,
          x: 0,
          y: 0,
          autoAlpha: 1,
        });
        gsap.set(mountainRef.current, { autoAlpha: 0 });
      };

      gsap.to(milestoneImage, {
        x: () => -getHorizontalDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: milestoneSection,
          start: "top top",
          end: () => `+=${getHorizontalDistance()}`,
          pin: milestoneSection,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      ScrollTrigger.create({
        trigger: milestoneSection,
        start: "top top",
        end: () =>
          `+=${Math.max(
            0,
            milestoneSection.offsetHeight +
              getHorizontalDistance() +
              about4Section.offsetHeight -
              window.innerHeight,
          )}`,
        onEnter: syncStickyMountain,
        onEnterBack: syncStickyMountain,
        onRefresh: (self) => {
          if (stickyMountainActive) syncStickyMountain(self);
        },
        onLeaveBack: () => {
          stickyMountainActive = false;
          gsap.set(stickyMountainRef.current, { autoAlpha: 0 });
          gsap.set(stickyMountainRef.current, {
            clearProps: "position,left,top,width,height,transform",
          });
          gsap.set(mountainRef.current, { autoAlpha: 1 });
        },
        invalidateOnRefresh: true,
      });
    }

    const orangeItems = Array.from(orangeValuesRef.current?.children ?? []);
    const greenItems = Array.from(greenValuesRef.current?.children ?? []);
    const valueHoldDuration = 4;
    const valueStagger = 0.08;

    // Initial state for the looping values animation. xPercent is used instead
    // of window.innerWidth so the slide stays correct on resize.
    gsap.set(greenItems, { xPercent: 100 });
    gsap.set(ihsanRef.current, { autoAlpha: 0 });

    // Only run the values animation while the Core Values section is on screen.
    const valuesTimeline = gsap.timeline({ repeat: -1, paused: true });
    ScrollTrigger.create({
      trigger: bgSection(ABOUT_2_SECTION),
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        if (self.isActive) valuesTimeline.play();
        else valuesTimeline.pause();
      },
    });
    valuesTimeline
      .set(orangeItems, { xPercent: 0 })
      .set(greenItems, { xPercent: 400 })
      .set(imanRef.current, { autoAlpha: 1 })
      .set(ihsanRef.current, { autoAlpha: 0 })
      .to({}, { duration: valueHoldDuration })
      .to(orangeItems, {
        xPercent: 400,
        duration: 1.4,
        stagger: valueStagger,
        ease: "power3.inOut",
      })
      .to(greenItems, {
        xPercent: 0,
        duration: 1.4,
        stagger: valueStagger,
        ease: "power3.inOut",
      }, "<")
      .to(ihsanRef.current, {
        autoAlpha: 1,
        duration: 1.4,
        ease: "power3.inOut",
      }, "<")
      .to(imanRef.current, {
        autoAlpha: 0,
        duration: 1.4,
        ease: "power3.inOut",
      }, "<")
      .to({}, { duration: valueHoldDuration })
      .to(greenItems, {
        xPercent: 400,
        duration: 1.4,
        stagger: valueStagger,
        ease: "power3.inOut",
      })
      .to(ihsanRef.current, {
        autoAlpha: 0,
        duration: 1.4,
        ease: "power3.inOut",
      }, "<")
      .to(imanRef.current, {
        autoAlpha: 1,
        duration: 1.4,
        ease: "power3.inOut",
      }, "<")
      .to(orangeItems, {
        xPercent: 0,
        duration: 1.4,
        stagger: valueStagger,
        ease: "power3.inOut",
      }, "<")
      .to({}, { duration: valueHoldDuration });
    });
    return () => media.revert();
  })
  return (
    <>
      <ScrollBackground sections={SCROLL_BACKGROUNDS} />
      <Navbar />
      <img
        ref={stickyMountainRef}
        src="/about-mountain-2.webp"
        srcSet="/about-mountain-2-2048.webp 2048w, /about-mountain-2.webp 3925w"
        sizes="252.43vw"
        width={3925}
        height={3365}
        alt=""
        loading="eager"
        decoding="async"
        className="pointer-events-none fixed left-0 top-0 z-0 max-w-none opacity-0"
      />
          <main className="relative z-[1]">
        <section data-bg-section={ABOUT_1_SECTION} className="relative aspect-1440/1024 w-full overflow-visible @container">
          <h1 className='absolute font-triplex font-bold left-[8.33%] top-[19.53%] text-white text-[5.69cqw]'>About <span className='text-[9.93cqw]'>SAI</span></h1>
          <div ref={mountainRef} className="pointer-events-none absolute z-2 right-[-110%] top-[16%] w-[252.43%]">
            <img
              ref={mountain1ImageRef}
              src="/about-mountain.webp"
              srcSet="/about-mountain-2048.webp 2048w, /about-mountain.webp 3923w"
              sizes="252.43vw"
              width={3923}
              height={3369}
              className="w-full"
              alt=""
              loading="eager"
              decoding="async"
            />
            <img
              ref={mountain2ImageRef}
              src="/about-mountain-2.webp"
              srcSet="/about-mountain-2-2048.webp 2048w, /about-mountain-2.webp 3925w"
              sizes="252.43vw"
              width={3925}
              height={3365}
              className="absolute left-0 top-0 w-full opacity-0"
              loading="eager"
              decoding="async"
              alt=""
            />
          </div>
          <div className='flex flex-col text-right absolute font-formata text-white right-[27.8%] top-[28.25%]'>
            <h2 className='text-[2.77cqw] font-semibold'>Visi</h2>
            <p className='text-[1.94cqw] max-w-[26.66cqw]'>Global center of excellence in education system</p>
          </div>
          <div className='flex flex-col text-right absolute font-formata text-white right-[39%] top-[48.25%]'>
            <h2 className='text-[2.77cqw] font-semibold'>Misi</h2>
            <p className='text-[1.94cqw] max-w-[34cqw]'>To develop leading generation with noble character through real life experience within community</p>
          </div>
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-[-1]">
            <img src="/second-section-cloud-1.svg" className="absolute top-[1.95%] right-0 w-[36.67%]" alt="" />
            <img src="/second-section-cloud-2.svg" className="absolute top-0 left-[1.67%] w-[29.1%]" alt="" />
            <img src="/second-section-cloud-3.svg" className="absolute top-[15.63%] right-[-8.33%] w-[30.83%]" alt="" />
            <img src="/second-section-cloud-4.svg" className="absolute top-[31.25%] left-[-8.33%] w-[37.64%]" alt="" />
          </div>
          <img ref={cloud9Ref} src="/second-section-cloud-9.svg" alt="" className="absolute bottom-[-1.95%] z-10 left-[-23.61%] w-[60.28%]"/>
        </section>
        <section data-bg-section={ABOUT_2_SECTION} className="relative aspect-1440/1024 w-full overflow-visible @container">
          <div className='absolute text-[3.95cqw] font-medium top-[15.53%] left-[8.33%] font-formata  text-custom-biru-SAI-950'>
            <h2>Core Values</h2>
            <div className="relative">
              <h3 ref={imanRef}>(<span className="text-custom-jingga-SAI-600">IMAN</span>)</h3>
              <h3 ref={ihsanRef} className="absolute inset-0">(<span className="text-custom-hijau-SAI-600">IHSAN</span>)</h3>
            </div>
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <div ref={orangeValuesRef} className="absolute inset-0">
              <div className="absolute top-[23.44%] right-[33.33%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-jingga-SAI-600">Integrity</h2>
                <p className="text-[1.59cqw]">Konsisten terhadap nilai-nilai kebenaran</p>
              </div>
              <div className="absolute top-[35.16%] right-[43.06%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-jingga-SAI-600">Maturity</h2>
                <p className="max-w-[31.11cqw] text-[1.59cqw]">Menunjukan kematangan secara mental, emosional, sosial dan spiritual</p>
              </div>
              <div className="absolute top-[54.69%] right-[52.78%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-jingga-SAI-600">Accountability</h2>
                <p className="max-w-[35.56cqw] text-[1.59cqw]">Bertanggung jawab dan profesional dalam setiap aktivitas</p>
              </div>
              <div className="absolute top-[75.13%] right-[54.33%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-jingga-SAI-600">Nature-Savvy</h2>
                <p className="max-w-[35.56cqw] text-[1.59cqw]">Peka dan peduli terhadap alam semesta</p>
              </div>
            </div>
            <div ref={greenValuesRef} className="absolute inset-0">
              <div className="absolute top-[16.44%] right-[29.33%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-hijau-SAI-600">Influential</h2>
                <p className="max-w-[35.55cqw] text-[1.59cqw]">Memiliki kekuatan untuk mempengaruhi orang lain</p>
              </div>
              <div className="absolute top-[30.16%] right-[33.06%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-hijau-SAI-600">Humble</h2>
                <p className="max-w-[31.11cqw] text-[1.59cqw]">Rendah hati dan memuliakan orang lain</p>
              </div>
              <div className="absolute top-[42.16%] right-[44.06%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-hijau-SAI-600">Sociopreneurial</h2>
                <p className="text-[1.59cqw]">Berjiwa kewirausahaan yang berdampak sosial</p>
              </div>
              <div className="absolute top-[54.69%] right-[50.78%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-hijau-SAI-600">Agile</h2>
                <p className="max-w-[35.56cqw] text-[1.59cqw]">Tangkas menyesuaikan diri dalam menghadapi tantangan kehidupan nyata</p>
              </div>
              <div className="absolute top-[73.13%] right-[54.33%] text-right font-formata">
                <h2 className="text-[2.29cqw] font-medium text-custom-hijau-SAI-600">Novelty</h2>
                <p className="max-w-[35.56cqw] text-[1.59cqw]">Kreatif dan inovatif dalam berpikir dan bertindak</p>
              </div>
            </div>
          </div>
        </section>
        <section
          ref={milestoneSectionRef}
          data-bg-section={ABOUT_3_SECTION}
          className="relative z-30 aspect-1440/1024 w-full overflow-hidden @container"
        >
          <h2 className="absolute left-[5.56%] top-[15.63%] z-3 font-formata text-[3.95cqw] font-medium text-white">
            Milestone
          </h2>
          <img
            ref={milestoneImageRef}
            src="/about-milestone.webp"
            width={6557}
            height={731}
            alt="Sekolah Alam Indonesia milestones from 1999 to 2025"
            decoding="async"
            className="absolute left-[8.39%] top-[25%] z-10 w-[400.35%] max-w-none"
          />
        </section>
        <section ref={about4SectionRef} data-bg-section={ABOUT_4_SECTION} className="relative z-30 min-h-[71.11vw] w-full overflow-visible @container">
          <div className="flex flex-col gap-[2.5cqw] px-[7.56%] pt-[5.56%] pb-[8.33cqw]">
            {!aboutPage?.sections?.length && (
              <p className="font-formata text-[1.6cqw] text-custom-biru-SAI-300">
                Team information is coming soon.
              </p>
            )}
            {aboutPage?.sections?.map((section, sectionIndex) => {
              if (!section) return null;

              const people = (section.people ?? []).filter(
                (person): person is AboutPerson => person !== null,
              );

              return (
                <div
                  key={section._key ?? `${section.title ?? "about-section"}-${sectionIndex}`}
                  className="flex flex-col gap-[1.67cqw]"
                >
                  {section.title && (
                    <h2 className="font-formata text-[3.61cqw] font-medium text-custom-biru-SAI-50">
                      {section.title}
                    </h2>
                  )}
                  <div className="grid grid-cols-4 gap-x-[2.22cqw] gap-y-[2.78cqw]">
                    {people.map((person, personIndex) => (
                      <article
                        key={person._key ?? `${person.name ?? "person"}-${personIndex}`}
                        className="flex flex-col items-start gap-[0.56cqw] font-formata"
                      >
                        {person.image?.asset && (
                          <img
                            src={urlFor(person.image).width(488).height(488).fit("crop").auto("format").url()}
                            alt={person.image.alt ?? person.name ?? ""}
                            className="aspect-square w-[16.94cqw] rounded-[1.11cqw] object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        {person.name && (
                          <h3 className="text-[1.6cqw] font-medium text-custom-biru-SAI-300">
                            {person.name}
                          </h3>
                        )}
                        {person.jobTitle && (
                          <p className="text-[1.11cqw] font-normal text-[#DEDEDE]">
                            {person.jobTitle}
                          </p>
                        )}
                        {person.subtitle && (
                          <p className="text-[0.76cqw] font-light text-[#DEDEDE]">
                            {person.subtitle}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  )
}
