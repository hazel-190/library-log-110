import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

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

            <div className="ll-story-chapters">
                {chapters.map((chapter) => (
                    <ChapterSection key={chapter.slug} chapter={chapter} savedKeys={savedKeys} />
                ))}

                <p className="ll-footnote">
                    Page data loaded in {loadMs} ms ({fresh}).
                </p>
            </div>
        </Shell>
    );
}

Story.layout = (page: ReactNode) => page;
