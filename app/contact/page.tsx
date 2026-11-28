import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
	title: "Contact",
	description: "Contact Felicia Fel about product engineering, creative development, and thoughtful web work.",
};

const channels = [
	{
		index: "01",
		label: "Email",
		handle: "feliu.ren@gmail.com",
		href: "mailto:feliu.ren@gmail.com",
		note: "Best for projects, roles, and longer messages.",
	},
	{
		index: "02",
		label: "LinkedIn",
		handle: "Felicia Fel",
		href: "https://www.linkedin.com/in/felicia-fel/",
		note: "Work history and quick messages.",
	},
	{
		index: "03",
		label: "GitHub",
		handle: "@applescan",
		href: "https://github.com/applescan",
		note: "Code and side projects.",
	},
];

export default function ContactPage() {
	return (
		<>
			<SiteHeader />
			<main className="contact-page">
				<section className="contact-hero page-shell">
					<div>
						<p className="kicker">CONTACT</p>
						<h1>Have a project or role in mind?</h1>
						<p className="contact-lead">
							If you&apos;re working on a product or interactive campaign, send me a note.
							I&apos;d love to hear about it.
						</p>
					</div>
					<div className="contact-stamp" aria-hidden="true">
						<span>LET'S</span>
						<strong>HAVE<br />A COFFEE</strong>
						<small>CHAT</small>
					</div>
				</section>

				<section className="contact-channels page-shell" aria-label="Contact channels">
					{ channels.map((channel) => (
						<a key={ channel.label } href={ channel.href } target={ channel.label === "Email" ? undefined : "_blank" } rel="noreferrer">
							<span>{ channel.index }</span>
							<div>
								<p>{ channel.label }</p>
								<h2>{ channel.handle }</h2>
							</div>
							<p>{ channel.note }</p>
							<strong aria-hidden="true">↗</strong>
						</a>
					)) }
				</section>

				<section className="contact-note-section page-shell">
					<p>Say hello!</p>
					<h2>I read every message myself. Tell me a little about what you&apos;re working on.</h2>
					<a className="primary-button" href="mailto:feliu.ren@gmail.com?subject=Hello%20Felicia">
						Send me an email <span aria-hidden="true">↗</span>
					</a>
				</section>
			</main>
		</>
	);
}
