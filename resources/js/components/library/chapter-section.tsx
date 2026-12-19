import { useState, type CSSProperties } from 'react';

import BookCard from '@/components/library/book-card';
import type { Book, Chapter } from '@/types/library';

type Props = { chapter: Chapter; savedKeys: string[] };

export default function ChapterSection({ chapter, savedKeys }: Props) {
    const [books, setBooks] = useState<Book[]>(chapter.books);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(chapter.hasMore);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function loadMore() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`/chapters/${chapter.slug}/books?page=${page + 1}`, {
                headers: { Accept: 'application/json' },
            });
            if (!res.ok) throw new Error('bad response');
            const data: { books: Book[]; hasMore: boolean } = await res.json();
            setBooks((current) => [...current, ...data.books.filter((b) => !current.some((c) => c.key === b.key))]);
            setPage((p) => p + 1);
            setHasMore(data.hasMore);
        } catch {
            setError('Could not load more books. Check your connection and try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <section id={chapter.slug} className="ll-chapter" style={{ '--accent': chapter.accent } as CSSProperties}>
                <div className="ll-chapter-head">
                    <p className="no">
                        Chapter {chapter.number}, {chapter.years}
                    </p>
                    <h2 className="ll-display">{chapter.title}</h2>
                    <p className="tag">{chapter.tagline}</p>
                    <p className="intro">{chapter.intro}</p>
                </div>

                {books.length === 0 ? (
                    <p className="ll-muted">No books found for this era right now.</p>
                ) : (
                    <div className="ll-grid">
                        {books.map((book) => (
                            <BookCard key={book.key} book={book} chapter={chapter.slug} saved={savedKeys.includes(book.key)} />
                        ))}
                        {loading && Array.from({ length: 4 }).map((_, i) => <div key={i} className="ll-skeleton" />)}
                    </div>
                )}

                {error && (
                    <p role="alert" className="ll-error ll-more">
                        {error}
                    </p>
                )}
                {hasMore && (
                    <div className="ll-more">
                        <button type="button" className="ll-btn ghost" onClick={loadMore} disabled={loading}>
                            {loading ? 'Loading…' : 'Show more from this era'}
                        </button>
                    </div>
                )}
            </section>

            {chapter.bridge && <p className="ll-bridge">{chapter.bridge}</p>}
        </>
    );
}
