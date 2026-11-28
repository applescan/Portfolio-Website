import Link from "next/link";

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div>
				<p className="kicker">LET&apos;S TALK</p>
				<h2>Have a project, role, or idea in mind?</h2>
			</div>
			<a className="scribble-link" href="mailto:feliu.ren@gmail.com">
				Let&apos;s make it real <span aria-hidden="true">↗</span>
			</a>
			<div className="footer-meta">
				<span>Felicia Fel</span>
				<div>
					<a href="https://github.com/applescan" target="_blank" rel="noreferrer">
						GitHub
					</a>
					<a
						href="https://www.linkedin.com/in/felicia-fel/"
						target="_blank"
						rel="noreferrer"
					>
						LinkedIn
					</a>
					<Link href="/projects">Project archive</Link>
				</div>
				<span>Designed and built by Felicia.</span>
			</div>
		</footer>
	);
}
