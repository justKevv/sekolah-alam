import SpotifyEmbed from "#/components/sai/SpotifyEmbed";
import YouTubeEmbed from "#/components/sai/YouTubeEmbed";

type MediaEmbedProps = {
	link: string;
};

function getHostname(link: string) {
	try {
		return new URL(link).hostname.replace(/^www\./, "");
	} catch {
		return null;
	}
}

export default function MediaEmbed({ link }: MediaEmbedProps) {
	const hostname = getHostname(link);

	if (!hostname) return null;

	if (hostname === "open.spotify.com") {
		return <SpotifyEmbed link={link} />;
	}

	if (
		hostname === "youtube.com" ||
		hostname === "m.youtube.com" ||
		hostname === "youtu.be"
	) {
		return <YouTubeEmbed link={link} />;
	}

	return null;
}
