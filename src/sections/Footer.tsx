import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import Link from "next/link";
import { BsInstagram, BsLinkedin, BsTwitter, BsYoutube } from "react-icons/bs";

const footerLinks = [
	{ title: "YouTube", href: "#", icon: <BsYoutube /> },
	{ title: "Twitter", href: "#", icon: <BsTwitter /> },
	{ title: "Instagram", href: "#", icon: <BsInstagram /> },
	{ title: "LinkedIn", href: "#", icon: <BsLinkedin /> },
];

export const Footer = () => {
	return (
		<footer className='relative -z-10 overflow-x-clip'>
			<div className='absolute h-[400px] w-[1600px] bottom-0 left-1/2 -translate-x-1/2 bg-emerald-300/30 [mask-image:radial-gradient(50%_50%_at_bottom_center,black,transparent)] -z-10'></div>
			<div className='container'>
				<div className='border-t border-white/15 py-6 text-sm flex flex-col md:flex-row md:justify-between items-center gap-8'>
					<p className='text-white/40'>
						&copy; 2025 Ladipo Layode All rights reserved.
					</p>
					<nav className='flex flex-col md:flex-row items-center gap-8 md:gap-4'>
						{footerLinks.map((link) => (
							<a
								key={link.title}
								title={link.title}
								href={link.href}
								className='inline-flex items-center gap-1.5'>
								<span className='font-semibold'>{link.title}</span>
								<span className='size-4 font-semibold'>{link.icon}</span>
								{/* <ArrowUpRightIcon className='size-4' /> */}
							</a>
						))}
					</nav>
				</div>
			</div>
		</footer>
	);
};
