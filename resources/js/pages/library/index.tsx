import { Head, Link, router } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';

import LogDialog from '@/components/library/log-dialog';
import Shell from '@/components/library/shell';
import { coverUrl, fmt, loanState, STATUS_LABEL, type Paginated, type ReadingLog } from '@/types/library';

type Props = {
    logs: Paginated<ReadingLog>;
    filter: string | null;
    today: string;
    counts: { all: number; borrowed: number; overdue: number; want: number; reading: number; finished: number };
};

const TABS: { key: keyof Props['counts']; label: string; href: string }[] = [
    { key: 'all', label: 'All', href: '/logs' },
    { key: 'want', label: 'Want to read', href: '/logs?status=want' },
    { key: 'reading', label: 'Reading', href: '/logs?status=reading' },
    { key: 'finished', label: 'Finished', href: '/logs?status=finished' },
];

export default function LibraryIndex({ logs, filter, today, counts }: Props) {
    const [editing, setEditing] = useState<ReadingLog | null>(null);
    const [confirmId, setConfirmId] = useState<number | null>(null);

    function remove(id: number) {
        if (confirmId !== id) {
            setConfirmId(id);
            return;
        }
        router.delete(`/logs/${id}`, { preserveScroll: true, onFinish: () => setConfirmId(null) });
    }

    function markReturned(log: ReadingLog) {
        router.put(
            `/logs/${log.id}`,
            {
                status: log.status,
                rating: log.rating,
                notes: log.notes,
                borrowed_at: log.borrowed_at,
                due_at: log.due_at,
                return_to: log.return_to,
                returned_at: today,
            },
            { preserveScroll: true },
        );
    }

    return (
        <Shell>
            <Head title="My reading log" />

            <header className="ll-hero compact">
                <h1 className="ll-display">My reading log</h1>
                <p className="ll-lead">{counts.all === 0 ? 'Nothing here yet.' : `${counts.all} book${counts.all === 1 ? '' : 's'} on your shelf.`}</p>

                {counts.borrowed > 0 && (
                    <p className={`ll-summary ${counts.overdue > 0 ? 'alert' : ''}`} role="status">
                        {counts.borrowed} borrowed book{counts.borrowed === 1 ? '' : 's'} to return
                        {counts.overdue > 0 ? `, ${counts.overdue} overdue.` : '.'}{' '}
                        <Link href="/logs?status=borrowed">See what to return</Link>
                    </p>
                )}

                <nav aria-label="Filter" className="ll-tabs">
                    {TABS.map((t) => (
                        <Link key={t.key} href={t.href} preserveScroll className={(filter ?? 'all') === t.key ? 'active' : ''}>
                            {t.label} <span>{counts[t.key]}</span>
                        </Link>
                    ))}
                </nav>
            </header>

            {logs.data.length === 0 ? (
                <div className="ll-empty">
                    <p>
                        {filter === 'borrowed'
                            ? 'No borrowed books right now.'
                            : filter
                              ? 'No books with this status.'
                              : 'Your log is empty. Search for a book or pick one from a chapter to start.'}
                    </p>
                    <Link href="/" className="ll-btn">
                        Find books
                    </Link>
                </div>
            ) : (
                <ul className="ll-log-list">
                    {logs.data.map((log) => {
                        const cover = coverUrl(log.cover_id, 'S');
                        const loan = loanState(log, today);
                        const out = log.borrowed_at && !log.returned_at;

                        return (
                            <li key={log.id} className="ll-log-row">
                                {cover ? (
                                    <img src={cover} alt="" loading="lazy" width={56} height={84} />
                                ) : (
                                    <div className="ll-cover-empty small" aria-hidden="true">
                                        {log.title.slice(0, 1)}
                                    </div>
                                )}

                                <div className="ll-log-main">
                                    <h2>{log.title}</h2>
                                    <p className="ll-muted">
                                        {log.author ?? 'Unknown author'}
                                        {log.first_publish_year ? `, ${log.first_publish_year}` : ''}
                                    </p>
                                    <p>
                                        <span className={`ll-badge ${log.status}`}>{STATUS_LABEL[log.status]}</span>{' '}
                                        {log.rating && (
                                            <span className="ll-rating" aria-label={`${log.rating} out of 5 stars`}>
                                                {'★'.repeat(log.rating)}
                                                {'☆'.repeat(5 - log.rating)}
                                            </span>
                                        )}
                                    </p>

                                    {loan && (
                                        <div className={`ll-loan ${loan.kind}`}>
                                            <strong>{loan.label}</strong>
                                            {out && log.due_at && <span>Due {fmt(log.due_at)}</span>}
                                            {out && log.return_to && <span>Return to: {log.return_to}</span>}
                                        </div>
                                    )}

                                    {log.notes && <p className="ll-notes">{log.notes}</p>}
                                </div>

                                <div className="ll-row-actions">
                                    {out && (
                                        <button className="ll-btn" onClick={() => markReturned(log)}>
                                            Mark returned
                                        </button>
                                    )}
                                    <button className="ll-btn ghost" onClick={() => setEditing(log)}>
                                        Edit
                                    </button>
                                    <button className="ll-btn ghost danger" onClick={() => remove(log.id)}>
                                        {confirmId === log.id ? 'Confirm remove' : 'Remove'}
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            {logs.last_page > 1 && (
                <nav className="ll-pager" aria-label="Pages">
                    {logs.prev_page_url ? <Link href={logs.prev_page_url} preserveScroll>Previous</Link> : <span />}
                    <span>
                        Page {logs.current_page} of {logs.last_page}
                    </span>
                    {logs.next_page_url ? <Link href={logs.next_page_url} preserveScroll>Next</Link> : <span />}
                </nav>
            )}

            <LogDialog log={editing} today={today} onClose={() => setEditing(null)} />
        </Shell>
    );
}

LibraryIndex.layout = (page: ReactNode) => page;