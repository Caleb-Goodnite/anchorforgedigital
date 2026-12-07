export default function NotFound() {
	return (
		<section className="notfound" aria-labelledby="notfound-h">
			<div className="container">
				<h1 id="notfound-h">This page is not here.</h1>
				<p className="lead">It may have moved when Anchorforge became a holding company.</p>
				<div className="hero__actions">
					<a className="btn btn--primary" href="/">
						Back to Anchorforge
					</a>
					<a className="btn" href="https://curblit.com">
						Visit Curblit
					</a>
				</div>
			</div>
		</section>
	);
}
