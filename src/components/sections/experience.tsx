import { Section } from "@/components/section";

interface ExperienceEntry {
    role: string;
    company: string;
    dates: string;
    bullets: string[];
}

const ENTRIES: ExperienceEntry[] = [
    {
        role: "Enterprise Intelligence Developer",
        company: "PCL Construction",
        dates: "Nov 2026 – Present",
        bullets: [
            "Back at PCL, working with Copilot Studio, Microsoft Fabric, and Microsoft Foundry",
        ],
    },
    {
        role: "Software Engineer II",
        company: "Latium Technologies",
        dates: "Feb 2025 – Nov 2026",
        bullets: [
            "Technical lead for a 4-engineer team; scaled deployment to 200+ production sites with 2× YoY growth",
            "Re-architected the telemetry pipeline: batching, parallel processing, and backpressure. It processes 2M+ events/day at p95 ~300ms from sensor to user-visible data",
            "Improved pipeline resilience through automated recovery, DLQ-based replay, and proactive alerting",
            "Rebuilt the team's shipping process with feature branching, CI-enforced branch protection, and release tagging. Established a weekly deployment cadence",
        ],
    },
    {
        role: "Lead Developer",
        company: "Eagles Communications",
        dates: "Mar 2026 – Dec 2026",
        bullets: [
            "Cut TTFB 62% by redesigning media delivery with Next.js, Cloudflare CDN, and a headless CMS, reducing page weight ~85%",
            "Built a self-service CMS that lets 5 non-technical staff publish independently, cutting content-update turnaround from days to minutes",
            "Migrated 4 years of newsletter archive from PDF to SEO-indexed web articles, growing monthly engagement by 50%",
        ],
    },
    {
        role: "Software Engineer I",
        company: "Latium Technologies",
        dates: "Sep 2022 – Feb 2025",
        bullets: [
            "Architected an edge computing platform in Go on ARM gateways: persistent queues processing 50 sensor events/sec, evaluating rules on-device in <100ms vs ~500ms cloud round-trip, sustaining full site protection through WAN outages",
            "Collaborated with hardware engineering to cut sensor-to-camera trigger latency from 30s to 2s using priority-based telemetry queues with device partitioning",
            "Mentored 5 engineers to production PRs within a week through pairing and live walkthroughs",
        ],
    },
    {
        role: "Software Developer I",
        company: "PCL Construction",
        dates: "Oct 2021 – Sep 2022",
        bullets: [
            "Sole developer on the platform-performance monitoring tooling for the IoT platform later led end-to-end at Latium",
            "Added follow-up reminder notifications that kept site teams from missing time-sensitive alarms across 100+ sites",
        ],
    },
];

export function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="divide-y divide-border-subtle">
                {ENTRIES.map((entry) => (
                    <article
                        key={`${entry.company}-${entry.role}`}
                        className="grid gap-x-8 gap-y-4 py-10 first:pt-0 last:pb-0 lg:grid-cols-[2fr_3fr]"
                    >
                        <div>
                            <h3 className="font-serif text-xl font-normal leading-snug text-text">
                                {entry.role}
                            </h3>
                            <p className="mt-1 text-sm text-text">{entry.company}</p>
                            <p className="mt-3 font-mono text-xs text-text-muted">{entry.dates}</p>
                        </div>
                        <ul className="max-w-[65ch] space-y-3 lg:pt-1">
                            {entry.bullets.map((bullet) => (
                                <li key={bullet} className="text-sm leading-relaxed text-text-muted">
                                    {bullet}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </Section>
    );
}
