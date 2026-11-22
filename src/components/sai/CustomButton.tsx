import type { ReactNode } from "react";
import SiteLink from "#/components/sai/SiteLink";
import * as m from "#/paraglide/messages";

interface CustomButtonProps {
	text?: string;
	color?: string;
	onClick?: () => void;
	className?: string;
	href?: string;
	children?: ReactNode;
}

const CustomButton: React.FC<CustomButtonProps> = ({
	text,
	color = "#0ea5e9",
	onClick,
	className = "",
	href = "/",
	children,
}) => {
	return (
		<SiteLink
			href={href}
			data-layer="Frame 25"
			className={`Frame25 p-4 rounded-[56px] inline-flex justify-center items-center gap-2.5 overflow-hidden cursor-pointer transition-opacity hover:opacity-90 ${className}`}
			style={{ backgroundColor: color }}
			onClick={onClick}
		>
			<div
				data-layer="Selengkapnya"
				className="Selengkapnya text-center justify-start text-white text-md font-bold font-formata leading-tight"
			>
				{children ?? text ?? m.selengkapnya()}
			</div>
		</SiteLink>
	);
};

export default CustomButton;
