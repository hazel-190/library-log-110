import { usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import BookCard from '@/components/library/book-card';
import type { Book } from '@/types/library';

type Result = { books: Book[]; hasMore: boolean; source: string };

export default function BookSearch({ savedKeys }: { savedKeys: string[] }) {
    const url = usePage().url;
    const q = (new URLSearchParams(url.split('?')[1] ?? '').get('q') ?? '').trim();

    const [books, setBooks] = useState<Book[] | null>(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [offline, setOffline] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sectionRef = useRef<HTMLElement>(null);
    const requestId = useRef(0);

    async function load(query: string, nextPage: number) {
        const id = ++requestId.current;
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`/books/search?q=${encodeURIComponent(query)}&page=${nextPage}`, {
                headers: { Accept: 'application/json' },
            });

            if (res.status === 422) throw new Error('Type at least 2 characters.');
            if (!res.ok) throw new Error(`Search failed (error ${res.status}). Please try again.`);

            const data: Result = await res.json();
            if (id !== requestId.current) return;

            setBooks((current) =>
                nextPage === 1
                    ? data.books
                    : [
                          ...(current ?? []),
                          ...data.books.filter((b) => !(current ?? []).some((c) => c.key === b.key)),
                      ],
            );
            setPage(nextPage);
            setHasMore(data.hasMore);
            setOffline(data.source === 'fallback');
        } catch (e) {
            if (id !== requestId.current) return;
            setError(
                e instanceof SyntaxError
                    ? 'Your session may have expired. Refresh the page.'
                    : (e as Error).message,
            );
        } finally {
            if (id === requestId.current) setLoading(false);
        }
    }

    // Search whenever the header search changes the address.
    useEffect(() => {
        setBooks(null);
        setHasMore(false);
        setOffline(false);
        setError(null);
        setPage(1);

        if (q.length < 2) {
            requestId.current++;
            setLoading(false);
            if (q.length === 1) setError('Type at least 2 characters.');
            return;
        }

        load(q, 1);
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [q]);

    if (!q) return null;

    return (
        <section
            ref={sectionRef}
            aria-label="Search results"
            className="ll-search"
            style={{ scrollMarginTop: '5rem', marginTop: '1.5rem' }}
        >
            <h2 className="ll-muted">Results for “{q}”</h2>

            {loading && !books && (
                <p role="status" className="ll-muted">
                    Searching…
                </p>
            )}

            {error && (
                <p role="alert" className="ll-error">
                    {error}
                </p>
            )}

            {offline && (
                <p role="status" className="ll-notice">
                    Open Library could not be reached, so only saved books are searched.
                </p>
            )}

            {books &&
                (books.length === 0 ? (
                    <p className="ll-muted" style={{ marginTop: '1rem' }}>
                        No books found for “{q}”.
                    </p>
                ) : (
                    <>
                        <div className="ll-grid">
                            {books.map((book) => (
                                <BookCard
                                    key={book.key}
                                    book={book}
                                    chapter="search"
                                    saved={savedKeys.includes(book.key)}
                                />
                            ))}
                        </div>
                        {hasMore && (
                            <div className="ll-more">
                                <button
                                    type="button"
                                    className="ll-btn ghost"
                                    disabled={loading}
                                    onClick={() => load(q, page + 1)}
                                >
                                    {loading ? 'Loading…' : 'Show more results'}
                                </button>
                            </div>
                        )}
                    </>
                ))}
        </section>
    );
}