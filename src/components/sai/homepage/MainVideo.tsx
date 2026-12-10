import { useEffect, useRef, useState } from "react";
import { ParallaxProvider } from "react-scroll-parallax";
import { RotatingGroups } from "#/components/sai/homepage/RotatingText";
import StableParallax from "#/components/sai/StableParallax";
import { usePrefersReducedMotion } from "#/hooks/usePrefersReducedMotion";
import * as m from "#/paraglide/messages";

const DEFAULT_VIDEO_URL = "https://www.youtube.com/watch?v=3Xmpee2399A";

function getYouTubeVideoId(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") return parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    if (host !== "youtube.com" && host !== "m.youtube.com" && host !== "youtube-nocookie.com") return null;
    if (parsed.pathname === "/watch") return parsed.searchParams.get("v");

    const pathParts = parsed.pathname.split("/").filter(Boolean);
    if (["embed", "shorts", "live"].includes(pathParts[0] ?? "")) return pathParts[1] ?? null;
    return null;
  } catch {
    return null;
  }
}

export function MainVideo({ src }: { src?: string | null }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const youTubeFrameRef = useRef<HTMLIFrameElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoUrl = src || DEFAULT_VIDEO_URL;
  const youTubeVideoId = getYouTubeVideoId(videoUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    void video.play().catch(() => {});
  }, [prefersReducedMotion]);
  
  return (
    <div className="relative aspect-video w-full h-full @container">
      {youTubeVideoId ? (
        <iframe
          ref={youTubeFrameRef}
          src={`https://www.youtube-nocookie.com/embed/${youTubeVideoId}?autoplay=${prefersReducedMotion ? 0 : 1}&mute=1&loop=1&playlist=${youTubeVideoId}&playsinline=1&controls=0&disablekb=1&fs=0&enablejsapi=1&rel=0`}
          title="Sekolah Alam homepage video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-full border-0 z-5"
          style={{ clipPath: "ellipse(100% 92% at 50% 0%)" }}
        />
      ) : (
        <video
          ref={videoRef}
          src={videoUrl}
          loop
          muted={isMuted}
          playsInline
          width={1280}
          height={720}
          className="w-full h-full object-cover object-center z-5"
          style={{ clipPath: "ellipse(100% 92% at 50% 0%)" }}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-black/40"
        style={{
          clipPath: "ellipse(100% 92% at 50% 0%)",
        }}></div>
      <div className="absolute inset-x-0 bottom-[30%] z-10 text-center">
        <ParallaxProvider>
          <StableParallax speed={5}>
            <RotatingGroups />
          </StableParallax>
        </ParallaxProvider>
        
      </div>
      <button
        type="button"
        aria-label={isMuted ? m.home_sound_on() : m.home_sound_off()}
        className="absolute bottom-[25%] right-[1.94%] z-34 backdrop-filter backdrop-blur-xs bg-custom-gray bg-opacity-60 border-white/13 border-1 hover:bg-opacity-80 rounded-full p-[0.83cqw] transition-all duration-200 group"
        onClick={() => {
          if (youTubeVideoId) {
            const command = isMuted ? "unMute" : "mute";
            youTubeFrameRef.current?.contentWindow?.postMessage(
              JSON.stringify({ event: "command", func: command, args: [] }),
              "https://www.youtube-nocookie.com",
            );
          }
          setIsMuted(!isMuted);
        }}
      >
        {isMuted ? (
          // Muted icon (speaker with X)
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="text-white size-[1.67cqw]"
            aria-hidden="true"
          >
            <path
              d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V9.18L16.45 11.63C16.47 11.76 16.5 11.88 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.64 15.82C20.22 14.69 20.5 13.39 20.5 12C20.5 7.72 18 4.14 14.5 3.23V4.79C17.09 5.65 19 8.61 19 12ZM4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.21C15.38 19.86 16.63 19.2 17.69 18.35L19.73 20.39L21 19.12L12 10.12L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          // Unmuted icon (speaker with sound waves)
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="text-white size-[1.67cqw]"
            aria-hidden="true"
          >
            <path
              d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.02C15.5 15.29 16.5 13.77 16.5 12ZM14 3.23V4.79C17.09 5.65 19 8.61 19 12S17.09 18.35 14 19.21V20.77C18.01 19.86 21 16.28 21 12S18.01 4.14 14 3.23Z"
              fill="currentColor"
            />
          </svg>
        )}
      </button>
    </div>
  )
}
