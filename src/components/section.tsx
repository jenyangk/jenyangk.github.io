import type { ReactNode } from "react";

interface SectionProps {
    id?: string;
    title: string;
    children: ReactNode;
}

/** Full-width rule, heading in the left column, content in the right. */
export function Section({ id, title, children }: SectionProps) {
    return (
        <section
            id={id}
            className="grid scroll-mt-14 gap-x-8 gap-y-8 border-t border-border pt-5 pb-20 md:grid-cols-[1fr_3fr] md:pb-28"
        >
            <h2 className="self-start font-serif text-2xl font-normal text-text md:sticky md:top-20">
                {title}
            </h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}
