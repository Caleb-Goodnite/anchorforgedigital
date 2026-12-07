import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Geist_Mono } from 'next/font/google';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const display = localFont({
	src: [
		{ path: '../fonts/Switzer-400.woff2', weight: '400', style: 'normal' },
		{ path: '../fonts/Switzer-500.woff2', weight: '500', style: 'normal' }
	],
	variable: '--font-switzer',
	display: 'swap'
});

const mono = Geist_Mono({
	subsets: ['latin'],
	weight: ['400'],
	variable: '--font-geist-mono',
	display: 'swap'
});

export const metadata: Metadata = {
	metadataBase: new URL('https://anchorforgedigital.com'),
	title: {
		default: 'Anchorforge builds and runs software products',
		template: '%s | Anchorforge'
	},
	description:
		'Anchorforge is a holding company that builds and runs its own software products, including Curblit and Northbound Hosting.',
	icons: { icon: '/favicon.svg' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={`${display.variable} ${mono.variable}`}>
			<body>
				<a href="#main" className="skip">
					Skip to the page
				</a>
				<Nav />
				<main id="main">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
