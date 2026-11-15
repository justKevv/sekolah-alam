export default function WhatsAppButton() {
	return (
		<div className="fixed bottom-6 right-6 z-50">
			<a
				href="https://wa.me/XXXXXXXXXXX"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Chat on WhatsApp"
			>
				<img
					src="/whatsapp.gif"
					alt="WhatsApp"
					width={80}
					height={80}
					className="drop-shadow-lg"
				/>
			</a>
		</div>
	);
}
