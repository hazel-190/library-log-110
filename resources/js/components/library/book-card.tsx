import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import { coverUrl, type Book, type SharedProps } from '@/types/library';

type Props = { book: Book; chapter: string; saved: boolean };

export default function BookCard({ book, chapter, saved }: Props) {
    const user = usePage<SharedProps>().props.auth?.user;
    const [broken, setBroken] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const cover = coverUrl(book.cover_id);

    function add() {
        if (!user) {
            router.visit('/login');
            return;
        }
        setError(null);
        router.post(
            '/logs',
            {
                work_key: book.key,
                title: book.title,
                author: book.author,
                cover_id: book.cover_id,
                first_publish_year: book.year,
                chapter,
                status: 'want',
            },
            {
                preserveScroll: true,
                preserveState: true,
                onStart: () => setBusy(true),
                onFinish: () => setBusy(false),
                onError: (errors) => setError(Object.values(errors)[0] ?? 'Could not add this book.'),
            },
        );
    }

    return (
        <article className="ll-card">
            {cover && !broken ? (
                <img
                    className="ll-cover"
                    src={cover}
                    alt={`Cover of ${book.title}`}
                    loading="lazy"
                    width={200}
                    height={300}
                    onError={() => setBroken(true)}
                />
            ) : (
                <div className="ll-cover-empty">{book.title}</div>
            )}

            <h3>{book.title}</h3>
            <p className="ll-muted" title={book.year ? `First published in ${book.year}` : undefined}>
                {book.author ?? 'Unknown author'}
                {book.year ? `, ${book.year}` : ''}
            </p>

            <button type="button" className={saved ? 'll-btn ghost' : 'll-btn'} disabled={saved || busy} onClick={add}>
                {saved ? 'In your log' : busy ? 'Adding…' : 'Add to my log'}
            </button>
            {error && (
                <small role="alert" className="ll-error">
                    {error}
                </small>
            )}
        </article>
    );
}
