import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityClient = createClient({
	projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
	dataset: import.meta.env.VITE_SANITY_DATASET || "production",
	apiVersion: import.meta.env.VITE_SANITY_API_VERSION || "2024-01-01",
	useCdn: true,
});

const imageBuilder = createImageUrlBuilder(sanityClient);

export function urlFor(source: Parameters<typeof imageBuilder.image>[0]) {
	return imageBuilder.image(source);
}
