import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '../components/ContactForm';
import curblitShot from '../../public/images/products/curblit.jpg';
import northboundShot from '../../public/images/products/northbound.jpg';

const EMAIL = 'anchorforgedigital@gmail.com';

export const metadata: Metadata = {
	alternates: { canonical: '/' },
	openGraph: {
		type: 'website',
		url: 'https://anchorforgedigital.com/',
		title: 'Anchorforge builds and runs software products',
		description:
			'Anchorforge is a holding company that builds and runs its own software products, including Curblit and Northbound Hosting.',
		images: [{ url: '/images/products/curblit.jpg', alt: 'The Curblit homepage' }],
		siteName: 'Anchorforge',
		locale: 'en_US'
	}
};

const organization = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	name: 'Anchorforge',
	url: 'https://anchorforgedigital.com/',
	logo: 'https://anchorforgedigital.com/logo.svg',
	email: EMAIL,
	founder: { '@type': 'Person', name: 'Caleb Goodnite' },
	subOrganization: [
		{ '@type': 'Organization', name: 'Curblit', url: 'https://curblit.com/' },
		{ '@type': 'Organization', name: 'Northbound Hosting', url: 'https://northboundhosting.com/' }
	]
};

const PRODUCTS = [
	{
		no: '01',
		name: 'Curblit',
		line: 'The website builder for small businesses, with online booking and one inbox.',
		status: 'Live',
		live: true,
		href: 'https://curblit.com',
		address: 'curblit.com'
	},
	{
		no: '02',
		name: 'Northbound Hosting',
		line: 'Game servers and cloud VMs on dedicated hardware, copied every night.',
		status: 'Live',
		live: true,
		href: 'https://northboundhosting.com',
		address: 'northboundhosting.com'
	}
];

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
			/>

			{/* Hero: the head leads, Curblit framed beneath it as one example */}
			<section className="hero" id="top" aria-labelledby="hero-h">
				<div className="container hero__base">
					<h1 id="hero-h">We build software and keep it running.</h1>
					<div className="hero__aside">
						<p className="lead">
							Anchorforge is a holding company. Curblit is one of its products.
						</p>
						<div className="hero__actions">
							<a className="btn btn--primary" href="#products">
								See the products
							</a>
							<a className="btn" href="https://curblit.com">
								Visit Curblit
							</a>
						</div>
					</div>
				</div>
				<div className="container">
					<figure
						className="photo ticks hero__shot"
						data-slot="hero"
						data-kind="product"
						data-alt="The Curblit homepage"
					>
						<Image
							src={curblitShot}
							alt="The Curblit homepage: describe your business and Curblit builds the website"
							priority
							sizes="(max-width: 1440px) 100vw, 1312px"
							style={{ objectPosition: '50% 0%' }}
						/>
						<div className="strip" data-keep>
							<div className="strip__in">
								<div>
									<span className="label">Product</span>
									<span className="measure">Curblit</span>
								</div>
								<div>
									<span className="label">Address</span>
									<span className="measure">curblit.com</span>
								</div>
								<div>
									<span className="label">Status</span>
									<span className="measure status--live">Live</span>
								</div>
							</div>
						</div>
					</figure>
				</div>
			</section>

			{/* The register: what Anchorforge holds */}
			<section className="register" id="products" aria-labelledby="products-h">
				<div className="container">
					<div className="grid head">
						<h2 id="products-h">What Anchorforge runs</h2>
						<p className="lead">Each product keeps its own name, site and customers. More are on the way.</p>
					</div>
					<table className="ledger">
						<caption className="visually-hidden">Anchorforge products</caption>
						<thead>
							<tr>
								<th scope="col">No.</th>
								<th scope="col">Product</th>
								<th scope="col">What it does</th>
								<th scope="col">Status</th>
								<th scope="col">Address</th>
							</tr>
						</thead>
						<tbody>
							{PRODUCTS.map((p) => (
								<tr key={p.no}>
									<td className="measure ledger__no">{p.no}</td>
									<th scope="row" className="ledger__name">
										{p.name}
									</th>
									<td className="ledger__line">{p.line}</td>
									<td className={`measure ${p.live ? 'status--live' : 'status--soon'}`}>
										{p.status}
									</td>
									<td>
										<a className="measure ledger__link" href={p.href}>
											{p.address}
										</a>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			{/* Curblit, in its own published numbers */}
			<section className="product" id="curblit" aria-labelledby="curblit-h">
				<div className="container">
					<div className="grid head">
						<h2 id="curblit-h">Curblit builds the website for you</h2>
						<p className="lead">
							A small business describes itself in a sentence. Curblit writes the site, takes the
							bookings and keeps every message in one inbox.
						</p>
					</div>
					<dl className="figs">
						<div>
							<dt>Lowest SEO audit score on any page of its live example</dt>
							<dd className="measure">
								97<small>/100</small>
							</dd>
						</div>
						<div>
							<dt>JavaScript per page, compressed</dt>
							<dd className="measure">
								21<small>KB</small>
							</dd>
						</div>
						<div>
							<dt>Pages built from one sentence</dt>
							<dd className="measure">
								5<small>pages</small>
							</dd>
						</div>
					</dl>
					<div className="product__foot">
						<p className="product__source">
							Curblit&rsquo;s own figures, published on curblit.com.
						</p>
						<div className="hero__actions">
							<a className="btn btn--primary" href="https://curblit.com">
								Visit curblit.com
							</a>
							<a className="btn" href="https://curblit.com/guides">
								Curblit guides
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* Northbound: the capture beside ruled rows */}
			<section className="product" id="northbound" aria-labelledby="northbound-h">
				<div className="container">
					<div className="grid head">
						<h2 id="northbound-h">Northbound Hosting</h2>
						<p className="lead">Game servers and cloud VMs for people who host their own.</p>
					</div>
					<div className="grid split">
						<figure
							className="photo ticks split__shot"
							data-slot="northbound"
							data-kind="product"
							data-alt="The Northbound Hosting homepage"
						>
							<Image
								src={northboundShot}
								alt="The Northbound Hosting homepage: game servers and cloud VMs, with last night's backups listed"
								sizes="(max-width: 60rem) 100vw, 50vw"
							/>
						</figure>
						<div className="split__text">
							<dl className="rows">
								<div>
									<dt>Dedicated hardware</dt>
									<dd>Servers run on Northbound&rsquo;s own machines.</dd>
								</div>
								<div>
									<dt>Copied every night</dt>
									<dd>Each server is backed up to a second machine after it is snapshotted.</dd>
								</div>
								<div>
									<dt>Checked before it counts</dt>
									<dd>Every copy is verified with SHA-256; a damaged one is discarded.</dd>
								</div>
							</dl>
							<a className="btn" href="https://northboundhosting.com">
								Visit northboundhosting.com
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* Then, now, next: the company's sequence, drawn on one axis */}
			<section className="story" id="story" aria-labelledby="story-h">
				<div className="container">
					<div className="grid head">
						<h2 id="story-h">From studio to holding company</h2>
						<p className="lead">
							Anchorforge no longer takes client website projects. Curblit does that job now.
						</p>
					</div>
					<ol className="axis">
						<li className="axis__step axis__step--then">
							<span className="label">Then</span>
							<span className="axis__name">A studio</span>
							<span className="axis__line">Websites built by hand for local businesses.</span>
						</li>
						<li className="axis__step axis__step--now">
							<span className="label">Now</span>
							<span className="axis__name">Curblit and Northbound</span>
							<span className="axis__line">Products of its own, live and running.</span>
						</li>
						<li className="axis__step axis__step--next">
							<span className="label">Next</span>
							<span className="axis__name">More products</span>
							<span className="axis__line">Each new one under its own name.</span>
						</li>
					</ol>
				</div>
			</section>

			<ContactForm />
		</>
	);
}
