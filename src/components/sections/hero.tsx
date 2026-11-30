import { KaomojiMascot, KaomojiMascotRef, KaomojiMood } from "@/components/kaomoji-mascot";

interface HeroProps {
    mascotRef: React.RefObject<KaomojiMascotRef | null>;
    mood?: KaomojiMood;
}

export function Hero({ mascotRef, mood = "default" }: HeroProps) {
    return (
        <section className="pt-28 md:pt-32">
            <KaomojiMascot
                ref={mascotRef}
                mood={mood}
                className="text-4xl md:text-5xl text-text"
            />
            <h1 className="mt-10 whitespace-nowrap font-serif text-[clamp(3.75rem,19vw,14.5rem)] font-normal leading-[0.95] tracking-[-0.03em] text-text">
                Andy Koh
            </h1>
            <div className="mt-8 grid gap-x-8 gap-y-3 border-t border-border py-4 font-mono text-xs text-text sm:grid-cols-[1fr_1fr_auto] md:grid-cols-[calc(25%-0.5rem)_1fr_auto] md:mt-12">
                <p>Full-stack software engineer</p>
                <p className="text-text-muted">Edmonton, Canada</p>
                <p className="sm:text-right">
                    <a
                        href="/Andy_Koh_Resume.pdf"
                        download="Andy_Koh_Resume.pdf"
                        className="underline decoration-border-subtle underline-offset-4 transition-colors hover:decoration-text"
                    >
                        Resume ↓
                    </a>
                </p>
            </div>
            <p className="max-w-[18ch] pt-16 pb-24 font-serif text-4xl leading-[1.1] text-text text-balance md:ml-[calc(25%+1.5rem)] md:pt-24 md:pb-36 md:text-6xl">
                Good systems are the ones you stop noticing.
            </p>
        </section>
    );
}
