export const featuredProjectSlugs = [
	"tokyo-game-show-2025",
	"diamond-valley",
	"mi-casa",
	"sarana",
] as const;

export const projectDetails: Record<
	string,
	{ code: string; category: string; tags: string[]; accent: string }
> = {
	"tokyo-game-show-2025": {
		code: "PROJECT 01",
		category: "Interactive campaign",
		tags: ["Angular", "Phaser", "Google Play"],
		accent: "red",
	},
	whazup: {
		code: "PROJECT 02",
		category: "Product experiment",
		tags: ["Next.js", "TypeScript", "Motion"],
		accent: "blue",
	},
	"mi-casa": {
		code: "PROJECT 03",
		category: "Playable web experience",
		tags: ["React", "Mini-games", "Creative code"],
		accent: "yellow",
	},
	sarana: {
		code: "PROJECT 04",
		category: "Family business tool",
		tags: ["Next.js", "Inventory", "POS"],
		accent: "green",
	},
	"diamond-valley": {
		code: "PROJECT 05",
		category: "Regional campaign",
		tags: ["Angular", "PixiJS", "Localisation"],
		accent: "blue",
	},
	"tokyo-game-show": {
		code: "PROJECT 06",
		category: "Interactive campaign",
		tags: ["Mini-game", "Event web", "Google Play"],
		accent: "red",
	},
	appreciateya: {
		code: "PROJECT 07",
		category: "Full-stack product",
		tags: ["Next.js", "Team culture", "AI"],
		accent: "green",
	},
	"what-to-eat": {
		code: "PROJECT 08",
		category: "Side project",
		tags: ["T3 Stack", "Food waste", "API"],
		accent: "yellow",
	},
	"nz-locum": {
		code: "PROJECT 09",
		category: "Capstone product",
		tags: ["React", "Node.js", "Marketplace"],
		accent: "green",
	},
	hikitia: {
		code: "PROJECT 10",
		category: "UX case study",
		tags: ["Research", "Testing", "Figma"],
		accent: "blue",
	},
	"mixtape-me": {
		code: "PROJECT 11",
		category: "Nostalgic web app",
		tags: ["Spotify API", "React", "Sharing"],
		accent: "red",
	},
};

export const facts = [
	{
		marker: "01",
		title: "Design + engineering",
		text: "I'm a full-stack engineer with a background in visual design.",
	},
	{
		marker: "02",
		title: "From 3D to web",
		text: "I studied 3D animation and VFX before moving into design and software.",
	},
	{
		marker: "03",
		title: "Away from the screen",
		text: "When I'm away from a screen, I'm usually dancing, at the gym, or outside somewhere.",
	},
	{
		marker: "04",
		title: "Based in Auckland",
		text: "I live and work in Auckland, Aotearoa New Zealand.",
	},
];

export const professionalHighlights = [
	{
		marker: "01",
		title: "AI creative resizing",
		text: "I built Youdooh's AI-powered creative resizing tool, using outpainting to create missing ad formats from a source image.",
	},
	{
		marker: "02",
		title: "Platform architecture",
		text: "I expanded Youdooh's organisation model beyond its advertiser-based hierarchy and delivered structural and backend improvements across the platform.",
	},
	{
		marker: "03",
		title: "Google Play at TGS 2025",
		text: "I was the campaign website's sole frontend developer, building its responsive public UI; the wider campaign reached 74,700 unique visitors and 242,000 plays.",
	},
	{
		marker: "04",
		title: "Diamond Valley 2024",
		text: "Built key frontend experiences for a campaign that recorded 1.4M+ plays and 3.7M sweepstakes entries.",
	},
	{
		marker: "05",
		title: "Carbon platform UX",
		text: "Led dashboard UX for a carbon-emissions platform used by clients including Westpac and Kiwibank.",
	},
];

export const experience = [
	{
		period: "2025 - NOW",
		company: "Youdooh",
		role: "Full Stack Engineer",
		detail: "Built Youdooh's AI-powered creative resizing tool, expanded its organisation model beyond an advertiser-based hierarchy, and delivered structural and backend improvements across the platform.",
	},
	{
		period: "2024 - 2025",
		company: "PHQ",
		role: "Intermediate Developer",
		detail: "Built interactive Google campaigns and playable web experiences with Angular, PixiJS, and Material UI.",
	},
	{
		period: "2023 - 2024",
		company: "Generate Zero",
		role: "Frontend Engineer",
		detail: "Led the dashboard UX for a carbon-emissions platform used by clients including Westpac and Kiwibank.",
	},
	{
		period: "2019 - 2022",
		company: "Deltapath",
		role: "Visual Designer to Senior Visual Designer",
		detail: "Worked across product UI/UX, websites, motion, video, social content, and brand design.",
	},
];

export const education = [
	"Disruptive Technologies Micro-credential (NZQA Level 8) - AcademyEX, Oct 2023",
	"Certificate in Software Engineering - AUT x Institute of Data, Jan 2023",
	"Professional Diploma in UX Design (with Glasgow Caledonian University) - UX Design Institute, Dec 2022",
	"Certificate in Intermediate Software Development, Level 5 - Future Skills Academy, Sep 2022",
	"Bachelor of Art and Design in 3D Animation & VFX - Media Design School, 2018",
];

export const capabilities = [
	"Full-stack product engineering",
	"Creative development",
	"Interactive campaigns",
	"Backend systems & APIs",
	"Testing, CI/CD & cloud delivery",
];
