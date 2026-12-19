export type Book = {
    key: string;
    title: string;
    author: string | null;
    year: number | null;
    cover_id: number | null;
};

export type Chapter = {
    slug: string;
    number: number;
    title: string;
    years: string;
    tagline: string;
    intro: string;
    bridge: string | null;
    accent: string;
    books: Book[];
    hasMore: boolean;
    source: 'api' | 'cache' | 'stale-cache' | 'fallback';
};

export type ReadingStatus = 'want' | 'reading' | 'finished';

export type ReadingLog = {
    id: number;
    work_key: string;
    title: string;
    author: string | null;
    cover_id: number | null;
    first_publish_year: number | null;
    chapter: string | null;
    status: ReadingStatus;
    rating: number | null;
    notes: string | null;
    borrowed_at: string | null;
    due_at: string | null;
    return_to: string | null;
    returned_at: string | null;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
};

export type SharedProps = {
    auth?: { user?: { name: string } | null };
};

export const STATUS_LABEL: Record<ReadingStatus, string> = {
    want: 'Want to read',
    reading: 'Reading',
    finished: 'Finished',
};

export const coverUrl = (id: number | null, size: 'S' | 'M' = 'M') =>
    id ? `https://covers.openlibrary.org/b/id/${id}-${size}.jpg` : null;

/* ---------- dates and library loans ---------- */

const DAY = 86_400_000;
const at = (s: string) => new Date(`${s}T00:00:00`).getTime();

export const ymd = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const addDays = (s: string, n: number) => {
    const d = new Date(`${s}T00:00:00`);
    d.setDate(d.getDate() + n);
    return ymd(d);
};

export const fmt = (s: string) =>
    new Date(`${s}T00:00:00`).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });

export type LoanState = { kind: 'overdue' | 'today' | 'soon' | 'out' | 'returned'; label: string };

export function loanState(log: ReadingLog, today: string): LoanState | null {
    if (!log.borrowed_at) return null;
    if (log.returned_at) return { kind: 'returned', label: `Returned ${fmt(log.returned_at)}` };
    if (!log.due_at) return { kind: 'out', label: 'Borrowed, no due date' };

    const diff = Math.round((at(log.due_at) - at(today)) / DAY);
    if (diff < 0) return { kind: 'overdue', label: `Overdue by ${-diff} day${diff === -1 ? '' : 's'}` };
    if (diff === 0) return { kind: 'today', label: 'Due today' };
    if (diff <= 3) return { kind: 'soon', label: `Due in ${diff} day${diff === 1 ? '' : 's'}` };
    return { kind: 'out', label: `Due in ${diff} days` };
}