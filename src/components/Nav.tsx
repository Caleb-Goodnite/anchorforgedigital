import Logo from './Logo';

export default function Nav() {
	return (
		<header className="nav">
			<div className="container nav__inner">
				<a className="nav__mark" href="/#top" aria-label="Anchorforge, back to the top">
					<Logo className="nav__logo" />
					<span>Anchorforge</span>
				</a>
				<nav className="nav__links" aria-label="Page">
					<a href="/#products">Products</a>
					<a href="/#curblit">Curblit</a>
					<a href="/#northbound">Northbound</a>
				</nav>
				<a className="btn" href="/#contact">
					Get in touch
				</a>
			</div>
		</header>
	);
}
