import type { ImageMetadata } from "astro";

import trueTourney from "../assets/true-tourney.png";
import inventoryOrderTracker from "../assets/inventory-order-tracker.png";
import allCleanHome from "../assets/all-clean-home.png";
import scaleVisibilityWebsite from "../assets/scale-visibility-website.png";
import seoAuditDashboard from "../assets/seo-audit-dashboard.png";
import emailKpi from "../assets/project5.png";
import itsAnArtPartyNextjs from "../assets/its-an-art-party-nextjs.png";
import scaleVisibility from "../assets/scale-visibility-app.png";
import milesSteps from "../assets/project4.png";
import astroHeadlessWp from "../assets/its_an_art_party.png";
import itsAnArtPartyWp from "../assets/its-an-art-party-wp.png";
import rectangleCalculator from "../assets/project1.png";
import feetInchesConverter from "../assets/project2.png";
import littleLemon from "../assets/project3.png";

/** Filter category used by the Work section chips. */
export type ProjectCategory =
	| "Full-Stack"
	| "Next.js"
	| "React"
	| "Astro"
	| "SEO"
	| "Python";

export interface Project {
	title: string;
	/** Short eyebrow label, e.g. "Full-Stack · AWS". */
	tag: string;
	/** Primary category, with optional additional filter categories. */
	cat: ProjectCategory;
	additionalCategories?: ProjectCategory[];
	anchor?: string;
	results?: { metrics: { value: string; label: string }[]; source: string; period: string; context: string }[];
	/** Top flagship projects — get the "Featured" treatment. */
	featured?: boolean;
	/** Learning builds — demoted to the quiet Foundations list (no screenshot). */
	foundation?: boolean;
	blurb: string;
	/** Concrete ownership and implementation evidence for featured case studies. */
	highlights?: string[];
	tech: string[];
	/** Screenshot. Omitted for foundation projects (rendered text-only). */
	image?: ImageMetadata;
	/** Public repository. Omitted when the source is private; the UI then offers a walkthrough on request. */
	github?: string;
	live: string;
	/** Text for the live link. Defaults to "Live demo". */
	liveLabel?: string;
}

/**
 * Order matters: the four flagship projects come first (they fill the
 * featured rows), the rest of the substantial work follows, and the three
 * learning builds (foundation: true) come last.
 */
export const projects: Project[] = [
	{
		title: "ScaleVisibility — AI Search Readiness Platform",
		tag: "Next.js · SaaS",
		cat: "Next.js",
		additionalCategories: ["SEO"],
		featured: true,
		blurb:
			"An authenticated AI-search audit platform I built and operate, combining saved reports, citation testing, technical analysis, competitor benchmarking and six public readiness tools.",
		highlights: [
			"Own product design, full-stack implementation, deployment and ongoing production operations.",
			"Built saved audits, AI citation matrices, competitor comparisons and paste-ready technical fixes on Supabase/PostgreSQL with Drizzle ORM.",
			"Implemented Stripe checkout (switched off for now, as the full audit is free) and Inngest background workflows, plus six public readiness tools.",
		],
		tech: [
			"Next.js 16",
			"TypeScript",
			"PostgreSQL",
			"Supabase",
			"Drizzle ORM",
			"Stripe",
			"Inngest",
			"Vercel",
			"GitHub Actions",
		],
		image: scaleVisibility,
		github: "https://github.com/joshuawinningham/scale-visibility-app-showcase",
		live: "https://app.scalevisibility.com/",
	},
	{
		title: "It's an Art Party — Multi-City Provider Directory",
		tag: "Next.js · Marketplace",
		cat: "Next.js",
		additionalCategories: ["SEO"],
		featured: true,
		blurb:
			"A production marketplace that lets providers manage free listings and sponsored placements across three live city directories.",
		highlights: [
			"Built authenticated provider self-service for listing management and sponsored upgrades.",
			"Implemented Clerk and Stripe billing, webhooks, PostgreSQL persistence with Drizzle, uploads, waitlists and lifecycle email.",
			"Added ISR, dynamic metadata, JSON-LD, sitemaps and llms.txt for search and AI-crawler visibility.",
		],
		tech: ["Next.js", "TypeScript", "Clerk", "Stripe", "PostgreSQL", "Playwright", "GitHub Actions"],
		image: itsAnArtPartyNextjs,
		github: "https://github.com/joshuawinningham/its-an-art-party-showcase",
		live: "https://www.itsanartparty.com/",
	},
	{
		title: "TrueTourney — Youth Sports Tournament Directory",
		tag: "Next.js · Data Automation",
		cat: "Next.js",
		additionalCategories: ["SEO"],
		anchor: "truetourney",
		featured: true,
		blurb:
			"An independent tournament discovery project I built and operate, with searchable event listings, automated data refreshes and director submissions.",
		highlights: [
			"Built tournament search and browsing by age, month, and city, with event pages showing fees and division availability.",
			"Implemented a data pipeline with scheduled refreshes, change history, and checks that prevent incomplete results from replacing existing data.",
			"Connected director submissions to notification and receipt emails, and built outbound-click tracking and reporting.",
		],
		results: [
			{
				metrics: [
					{ value: "2,301", label: "Google organic search clicks" },
					{ value: "+67%", label: "Clicks vs. preceding 28 days" },
				],
				source: "Google Search Console",
				period: "October 13–November 9, 2026",
				context: "Up from 1,377 clicks during September 15–October 12, 2026.",
			},
			{
				metrics: [
					{ value: "3,367", label: "U.S. visitors · all traffic sources" },
					{ value: "8,988", label: "U.S. page views · all traffic sources" },
				],
				source: "Vercel Web Analytics",
				period: "October 12–November 11, 2026",
				context: "Filtered to visitors in the United States, which leaves out automated traffic from other countries. Reported separately from Google search clicks.",
			},
		],
		tech: [
			"Next.js",
			"TypeScript",
			"Node.js",
			"Upstash Redis",
			"Resend",
			"Vercel",
			"Playwright",
			"GitHub Actions",
		],
		image: trueTourney,
		github: "https://github.com/joshuawinningham/true-tourney-showcase",
		live: "https://www.truetourney.com/",
	},
	{
		title: "Inventory & Order Tracker",
		tag: "Full-Stack · Azure",
		cat: "Full-Stack",
		featured: true,
		blurb:
			"A B2B inventory and order-fulfillment system with SKU tracking, enforced order workflows, automatic stock deduction and a complete audit trail, covered by 111 xUnit integration tests.",
		highlights: [
			"Built product, order and inventory workflows with strict status transitions and automatic stock deduction.",
			"Designed low-stock alerts and an audit trail around real operational requirements.",
			"Migrated the containerized ASP.NET Core API from AWS App Runner to Azure Container Apps with Azure SQL, Blob Storage, Key Vault and Microsoft Entra ID sign-in; the React UI is served from AWS S3 and CloudFront.",
		],
		tech: [
			"C#",
			"ASP.NET Core",
			"React",
			"Entity Framework Core",
			"SQL Server",
			"Docker",
			"xUnit",
			"Azure",
			"AWS",
			"GitHub Actions",
		],
		image: inventoryOrderTracker,
		github: "https://github.com/joshuawinningham/inventory-order-tracker",
		live: "https://d1t1jyx1chuvoh.cloudfront.net",
	},
	{
		title: "All Clean Home — Local Service Website",
		tag: "Astro · Local Business",
		cat: "Astro",
		additionalCategories: ["SEO"],
		blurb:
			"The marketing site for the Charlotte cleaning company I founded in 2008: Astro 6 and Tailwind v4 with a Formspree estimate form, LocalBusiness and FAQ JSON-LD, sitemap, legacy-URL redirects and GA4.",
		tech: ["Astro", "Tailwind CSS", "Formspree", "Vercel", "Playwright", "GitHub Actions"],
		image: allCleanHome,
		github: "https://github.com/joshuawinningham/all-clean-home-showcase",
		live: "https://www.allcleanhome.com/",
	},
	{
		title: "ScaleVisibility — Marketing Site & Free Tools",
		tag: "Astro · SEO",
		cat: "SEO",
		blurb:
			"The public side of ScaleVisibility: an Astro 6 site with an MDX blog, service pages, and six free AI-visibility tools built as React islands, two of them backed by rate-limited serverless routes calling Claude, OpenAI, Gemini and PageSpeed Insights.",
		tech: ["Astro", "React", "Tailwind CSS", "Vercel", "GitHub Actions"],
		image: scaleVisibilityWebsite,
		github: "https://github.com/joshuawinningham/scale-visibility-website-showcase",
		live: "https://www.scalevisibility.com/",
	},
	{
		title: "SEO Audit Dashboard",
		tag: "Next.js · SEO",
		cat: "SEO",
		blurb:
			"Audits any URL across nine SEO dimensions with weighted scoring, readability analysis and actionable fixes — progressive loading via React Suspense.",
		tech: ["Next.js", "TypeScript", "Cheerio"],
		image: seoAuditDashboard,
		github: "https://github.com/joshuawinningham/seo-audit-dashboard",
		live: "https://seo-audit-dashboard-pi.vercel.app/",
	},
	{
		title: "Email KPI Dashboard",
		tag: "React · Analytics",
		cat: "Full-Stack",
		blurb:
			"An email client and analytics dashboard with real-time open tracking, event history and KPI monitoring on a Fastify + Supabase backend.",
		tech: ["React", "Chart.js", "Fastify", "Supabase"],
		image: emailKpi,
		github: "https://github.com/joshuawinningham/10xinbox",
		// The Gmail sign-in needs the backend, which is paused; send visitors to the static sample dashboard.
		live: "https://www.10xinbox.com/#dashboard",
		liveLabel: "Sample dashboard",
	},
	{
		title: "Miles & Steps Tracker",
		tag: "Astro · Firebase",
		cat: "Astro",
		blurb:
			"A daily walking and running tracker for steps, calories and weight, synced across devices with Firebase and visualized with Chart.js.",
		tech: ["Astro", "Chart.js", "Firebase"],
		image: milesSteps,
		github: "https://github.com/joshuawinningham/miles-steps-tracker",
		live: "https://miles-steps-tracker.vercel.app",
	},
	{
		title: "Astro + Headless WordPress",
		tag: "Astro · Headless CMS",
		cat: "Astro",
		blurb:
			"A high-performance site using WordPress as a headless CMS, content fetched via REST and rendered statically with Astro.",
		tech: ["Astro", "WordPress", "REST"],
		image: astroHeadlessWp,
		github: "https://github.com/joshuawinningham/its-an-art-party",
		live: "https://its-an-art-party.vercel.app/",
	},
	{
		title: "It's an Art Party — WP Theme",
		tag: "WordPress · PHP",
		cat: "Full-Stack",
		blurb:
			"A custom WordPress theme for a Charlotte art-party business with client-editable fields and a REST-powered contact form.",
		tech: ["WordPress", "PHP", "MySQL"],
		image: itsAnArtPartyWp,
		github: "https://github.com/joshuawinningham/its-an-art-party-wp",
		live: "https://wordpress-961579-6230581.cloudwaysapps.com/",
	},
	{
		title: "Rectangle Area Calculator",
		tag: "Python · Flask",
		cat: "Python",
		foundation: true,
		blurb:
			"A Python/Flask web app that calculates rectangle area through a clean, responsive interface.",
		tech: ["Python", "Flask", "Tailwind"],
		image: rectangleCalculator,
		github: "https://github.com/joshuawinningham/rectangle-area-calculator",
		live: "https://rectangle-area-calculator.vercel.app",
	},
	{
		title: "Feet & Inches Converter",
		tag: "Python · Flask",
		cat: "Python",
		foundation: true,
		blurb:
			"Converts feet and inches to total inches with a visual block representation, built in Python and Flask.",
		tech: ["Python", "Flask", "Tailwind"],
		image: feetInchesConverter,
		github:
			"https://github.com/joshuawinningham/feet-inches-to-inches-converter",
		live: "https://feet-inches-to-inches-converter.vercel.app",
	},
	{
		title: "Little Lemon Restaurant",
		tag: "React · Capstone",
		cat: "React",
		foundation: true,
		blurb:
			"A responsive restaurant site with online table reservations, menu specials and testimonials, built in React.",
		tech: ["React", "JavaScript", "CSS3"],
		image: littleLemon,
		github: "https://github.com/joshuawinningham/react-capstone",
		live: "https://react-capstone-swart.vercel.app",
	},
];

/** Filter chip labels, in display order. "All" is the default. */
export const categories: Array<"All" | ProjectCategory> = [
	"All",
	"Full-Stack",
	"Next.js",
	"React",
	"Astro",
	"SEO",
	"Python",
];

/** Skill chips for the About section. */
export const searchSkills = [
	"Technical SEO",
	"AEO / GEO",
	"AI citation testing",
	"Structured data (JSON-LD)",
	"Core Web Vitals",
	"Google Search Console",
	"Local SEO",
	"Google Business Profile",
];

export const frontendSkills = [
	"React",
	"Next.js",
	"TypeScript",
	"Astro",
	"Tailwind",
	"Chart.js",
	"HTML/CSS",
];

export const backendSkills = [
	"C#",
	"ASP.NET Core",
	"Node.js",
	"Python",
	"Flask",
	"PostgreSQL",
	"Supabase",
	"AWS",
	"WordPress",
];
