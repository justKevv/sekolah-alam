type SpotifyEmbedProps = {
  link: string;
};

function getTrackId(link: string) {
  try {
    const url = new URL(link);
    const trackIndex = url.pathname.split("/").indexOf("track");
    const trackId = trackIndex >= 0 ? url.pathname.split("/")[trackIndex + 1] : "";

    return trackId || null;
  } catch {
    return null;
  }
}

export default function SpotifyEmbed({ link }: SpotifyEmbedProps) {
  const trackId = getTrackId(link);

  if (!trackId) return null;

  return (
    <iframe
      data-testid="embed-iframe"
      style={{ borderRadius: "12px" }}
      src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
      width="100%"
      height="352"
      frameBorder="0"
      allowFullScreen
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      title="Spotify track embed"
    />
  );
}
