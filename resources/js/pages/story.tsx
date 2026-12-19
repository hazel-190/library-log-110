import { Head } from '@inertiajs/react';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

import '../../css/library-chapters.css';
import BookSearch from '@/components/library/book-search';
import ChapterSection from '@/components/library/chapter-section';
import Shell from '@/components/library/shell';
import type { Chapter } from '@/types/library';

type Props = {
    intro: { title: string; text: string };
    chapters: Chapter[];
    savedKeys: string[];
    loadMs: number;
};

export default function Story({ intro, chapters, savedKeys, loadMs }: Props) {
    const offline = chapters.some((c) => c.source === 'fallback' || c.source === 'stale-cache');
    const fresh = chapters.every((c) => c.source === 'api') ? 'live from Open Library' : 'from cache';

    const [active, setActive] = useState<string>(chapters[0]?.slug ?? '');

    // Highlight the chapter you are reading as you scroll.
    useEffect(() => {
        const sections = chapters
            .map((c) => document.getElementById(c.slug))
            .filter((el): el is HTMLElement => el !== null);
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '-25% 0px -60% 0px' },
        );

        sections.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [chapters]);

    return (
        <Shell>
            <Head title="Books" />

            <header className="ll-hero">
                <h1 className="ll-display">{intro.title}</h1>
                <p className="ll-lead">{intro.text}</p>

                <BookSearch savedKeys={savedKeys} />

                {offline && (
                    <p role="status" className="ll-notice">
                        Open Library could not be reached, so some shelves show saved books instead. Your log still works.
                    </p>
                )}
            </header>

            <div className="ll-story-layout">
                <aside className="ll-rail" aria-label="Chapters">
                    <p className="ll-rail-title">Chapters</p>
                    <nav>
                        {chapters.map((c) => (
                            <a
                                key={c.slug}
                                href={`#${c.slug}`}
                                className={`ll-rail-item ${active === c.slug ? 'active' : ''}`}
                                style={{ '--accent': c.accent } as CSSProperties}
                                aria-current={active === c.slug ? 'true' : undefined}
                                onClick={() => setActive(c.slug)}
                            >
                                <span className="ll-rail-top">
                                    <em>{c.number}</em>
                                    <strong>{c.title}</strong>
                                </span>
                                <span className="ll-rail-more">
                                    <span>
                                        <small>{c.years}</small>
                                        <small>{c.tagline}</small>
                                    </span>
                                </span>
                            </a>
                        ))}
                    </nav>
                </aside>

                <div className="ll-story-chapters">
                    {chapters.map((chapter) => (
                        <ChapterSection key={chapter.slug} chapter={chapter} savedKeys={savedKeys} />
                    ))}

                    <p className="ll-footnote">
                        Page data loaded in {loadMs} ms ({fresh}).
                    </p>
                </div>
            </div>
        </Shell>
    );
}

Story.layout = (page: ReactNode) => page;