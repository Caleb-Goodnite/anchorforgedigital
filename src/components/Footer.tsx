const EMAIL = 'anchorforgedigital@gmail.com';

export default function Footer() {
	return (
		<footer className="foot">
			<div className="container foot__base">
				<nav className="foot__links" aria-label="Footer">
					<a href="/#products">Products</a>
					<a href="https://curblit.com">Curblit</a>
					<a href="https://northboundhosting.com">Northbound Hosting</a>
					<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					<a href="/privacy">Privacy</a>
					<a href="/terms">Terms</a>
				</nav>
				<p className="foot__legal">
					&copy; {new Date().getFullYear()} Anchorforge, the holding company behind Curblit,
					Northbound Hosting and more.
				</p>
			</div>
		</footer>
	);
}
