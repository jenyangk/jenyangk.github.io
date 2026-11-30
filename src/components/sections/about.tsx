import { Section } from "@/components/section";

export function About() {
    return (
        <Section id="about" title="About">
            <p className="font-serif text-2xl leading-snug text-text text-pretty md:text-4xl md:leading-[1.2]">
                Enterprise Intelligence Developer at PCL Construction, working
                with Copilot Studio, Microsoft Fabric, and Microsoft Foundry.
            </p>
            <p className="mt-8 max-w-[60ch] text-base leading-relaxed text-text-muted">
                Before that I built industrial IoT platforms at Latium
                Technologies that process millions of telemetry events a day.
                My focus is full-stack systems work. Edge computing, data
                pipelines, and the interfaces on top of them. I like tools
                that fit the problem, not the familiar ones.
            </p>
        </Section>
    );
}
