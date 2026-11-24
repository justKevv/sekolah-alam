import { useState } from "react";
import * as m from "#/paraglide/messages";

export type GalleryImage = {
	url: string;
	alt?: string;
};

type GalleryCarouselProps = {
	images: GalleryImage[];
};

export default function GalleryCarousel({ images }: GalleryCarouselProps) {
	const [activeIndex, setActiveIndex] = useState(0);
	const activeImage = images[activeIndex];

	const showPrevious = () => {
		setActiveIndex((index) => (index === 0 ? images.length - 1 : index - 1));
	};

	const showNext = () => {
		setActiveIndex((index) => (index + 1) % images.length);
	};

	return (
		<div className="w-full pt-6 relative flex flex-col justify-center items-center gap-6">
			<div className="w-full relative">
				<img
					width={972}
					height={484}
					alt={activeImage.alt || m.gallery_image_alt()}
					className="w-full h-[644px] rounded-2xl object-cover"
					src={activeImage.url}
				/>
			</div>

			<div className="w-full relative">
				<div className="w-full flex gap-4 sm:gap-6 overflow-x-auto pb-2">
					{images.map((image, index) => (
						<button
							key={image.url}
							type="button"
							onClick={() => setActiveIndex(index)}
							className={`shrink-0 basis-[calc((100%-48px)/4)] sm:basis-[calc((100%-72px)/4)] rounded-2xl overflow-hidden border-4 ${
								index === activeIndex
									? "border-custom-jingga-SAI-500"
									: "border-transparent"
							}`}
							aria-label={`Show image ${index + 1}`}
							aria-pressed={index === activeIndex}
						>
							<img
								width={1920}
								height={1440}
								alt={image.alt || m.gallery_image_alt()}
								className="w-full h-40 sm:h-44 rounded-2xl object-cover"
								src={image.url}
							/>
						</button>
					))}
				</div>

				<button
					type="button"
					onClick={showPrevious}
					aria-label="Previous image"
					className="size-8 absolute left-2 shadow-md top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-3xl inline-flex justify-center items-center hover:bg-black/60 transition-colors"
				>
					<svg
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="lucide lucide-chevron-left preview-icon"
					>
						<path d="m15 18-6-6 6-6" />
					</svg>
				</button>

				<button
					type="button"
					onClick={showNext}
					aria-label="Next image"
					className="size-8 absolute right-2 shadow-md top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-3xl inline-flex justify-center items-center hover:bg-black/60 transition-colors"
				>
					<svg
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="lucide lucide-chevron-right preview-icon"
					>
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>
			</div>
		</div>
	);
}
