import { Section } from "@/components/section";

type Tier = 1 | 2 | 3;

const TIER_GLYPH: Record<Tier, string> = { 1: "█", 2: "▓", 3: "▒" };
const TIER_OPACITY: Record<Tier, number> = { 1: 1, 2: 0.8, 3: 0.6 };

const TIERS: { tier: Tier; label: string; items: string[] }[] = [
    {
        tier: 1,
        label: "daily",
        items: ["TypeScript", "React", "Go", "C#", "Azure", "Copilot Studio", "Microsoft Fabric", "Microsoft Foundry"],
    },
    {
        tier: 2,
        label: "often",
        items: ["SQL", "Next.js", ".NET", "Cloudflare", "JavaScript"],
    },
    {
        tier: 3,
        label: "now and then",
        items: ["Python", "Angular", "React Native", "AWS"],
    },
];

export function Skills() {
    return (
        <Section id="skills" title="Skills">
            <dl className="divide-y divide-border-subtle border-b border-border-subtle">
                {TIERS.map(({ tier, label, items }) => (
                    <div
                        key={label}
                        className="grid gap-x-8 gap-y-2 py-5 first:pt-0 sm:grid-cols-[1fr_3fr]"
                    >
                        <dt className="font-mono text-xs leading-7 text-text-muted">
                            <span
                                aria-hidden="true"
                                className="mr-2 text-accent-strong"
                                style={{ opacity: TIER_OPACITY[tier] }}
                            >
                                {TIER_GLYPH[tier].repeat(4 - tier)}
                            </span>
                            {label}
                        </dt>
                        <dd className="text-lg leading-7 text-text">{items.join(", ")}</dd>
                    </div>
                ))}
            </dl>
            <p className="mt-6 max-w-[60ch] text-sm leading-relaxed text-text-muted">
                Underneath all of it: real-time telemetry, edge computing,
                distributed systems, event-driven design, observability.
            </p>
        </Section>
    );
}
