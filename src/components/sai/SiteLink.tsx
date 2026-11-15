import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

type SiteLinkProps = Omit<ComponentProps<"a">, "href"> & {
	href: string;
};

const EXTERNAL_HREF = /^([a-z][a-z\d+.-]*:|#|$)/i;

export default function SiteLink({ href, ...props }: SiteLinkProps) {
	if (EXTERNAL_HREF.test(href)) {
		return <a href={href} {...props} />;
	}

	return <Link to={href as "/"} {...props} />;
}
