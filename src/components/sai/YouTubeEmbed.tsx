type YouTubeEmbedProps = {
	link: string;
};

function getVideoId(link: string) {
	try {
		const url = new URL(link);
		const host = url.hostname.replace(/^www\./, "");
		const segments = url.pathname.split("/").filter(Boolean);

		if (host === "youtu.be") {
			return segments[0] || null;
		}

		if (host === "youtube.com" || host === "m.youtube.com") {
			const videoParam = url.searchParams.get("v");
			if (videoParam) return videoParam;

			const embedIndex = segments.findIndex((segment) =>
				["embed", "shorts", "live"].includes(segment),
			);
			return embedIndex >= 0 ? segments[embedIndex + 1] || null : null;
		}

		return null;
	} catch {
		return null;
	}
}

export default function YouTubeEmbed({ link }: YouTubeEmbedProps) {
	const videoId = getVideoId(link);

	if (!videoId) return null;

	return (
		<div className="w-full aspect-video rounded-xl overflow-hidden">
			<iframe
				data-testid="embed-iframe"
				src={`https://www.youtube.com/embed/${videoId}`}
				width="100%"
				height="100%"
				frameBorder="0"
				allowFullScreen
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerPolicy="strict-origin-when-cross-origin"
				loading="lazy"
				title="YouTube video embed"
			/>
		</div>
	);
}
