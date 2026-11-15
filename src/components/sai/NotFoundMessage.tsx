import SiteLink from "#/components/sai/SiteLink";

type NotFoundMessageProps = {
	message: string;
	backHref: string;
	backLabel: string;
};

export default function NotFoundMessage({
	message,
	backHref,
	backLabel,
}: NotFoundMessageProps) {
	return (
		<div className="w-full min-h-[60vh] flex flex-col justify-center items-center gap-4 px-4 py-24">
			<p className="text-neutral-600 text-lg font-medium font-formata">
				{message}
			</p>
			<SiteLink
				href={backHref}
				className="text-custom-biru-SAI-600 text-sm font-formata underline"
			>
				{backLabel}
			</SiteLink>
		</div>
	);
}
