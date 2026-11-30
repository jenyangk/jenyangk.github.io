import { Section } from "@/components/section";

const BOOKS = [
    { title: "The Poverty of Historicism", author: "Karl Popper" },
    {
        title: "Designing Data-Intensive Applications, 2nd Edition",
        author: "Martin Kleppmann and Chris Riccomini",
    },
    { title: "AI Engineering", author: "Chip Huyen" },
];

export function Reading() {
    return (
        <Section title="Recently read">
            <ul className="divide-y divide-border-subtle border-b border-border-subtle">
                {BOOKS.map((book) => (
                    <li
                        key={book.title}
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 first:pt-0"
                    >
                        <span className="font-serif text-lg text-text">{book.title}</span>
                        <span className="font-mono text-xs text-text-muted">{book.author}</span>
                    </li>
                ))}
            </ul>
            <p className="mt-6 font-mono text-xs leading-relaxed text-text-muted">
                Off the screen: badminton, cooking, travelling, astrophotography on clear
                nights.
            </p>
        </Section>
    );
}
