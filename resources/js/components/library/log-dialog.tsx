import { useForm } from '@inertiajs/react';
import '../../../css/library-loan.css';
import { useEffect, useRef } from 'react';
import { addDays, STATUS_LABEL, type ReadingLog, type ReadingStatus } from '@/types/library';

type Props = {
    log: ReadingLog | null;
    today: string;
    onClose: () => void;
};

type FormData = {
    status: ReadingStatus;
    rating: number | null;
    notes: string;
    borrowed: boolean;
    borrowed_at: string;
    due_at: string;
    return_to: string;
    returned_at: string;
};

const blank: FormData = {
    status: 'want',
    rating: null,
    notes: '',
    borrowed: false,
    borrowed_at: '',
    due_at: '',
    return_to: '',
    returned_at: '',
};

export default function LogDialog({ log, today, onClose }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const form = useForm<FormData>(blank);
    const { data, setData, errors } = form;

    // Open or close the native dialog, and load the chosen book into the form.
    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;

        if (log) {
            form.setData({
                status: log.status,
                rating: log.rating,
                notes: log.notes ?? '',
                borrowed: log.borrowed_at !== null,
                borrowed_at: log.borrowed_at ?? '',
                due_at: log.due_at ?? '',
                return_to: log.return_to ?? '',
                returned_at: log.returned_at ?? '',
            });
            form.clearErrors();
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [log]);

    function toggleBorrowed(on: boolean) {
        if (on) {
            const start = data.borrowed_at || today;
            setData({
                ...data,
                borrowed: true,
                borrowed_at: start,
                due_at: data.due_at || addDays(start, 14),
            });
        } else {
            setData({ ...data, borrowed: false, borrowed_at: '', due_at: '', return_to: '', returned_at: '' });
        }
    }

    function submit(e: React.FormEvent) {
        e.preventDefault();
        if (!log) return;

        form.transform((d) => ({
            status: d.status,
            rating: d.rating,
            notes: d.notes.trim() || null,
            borrowed_at: d.borrowed ? d.borrowed_at || null : null,
            due_at: d.borrowed ? d.due_at || null : null,
            return_to: d.borrowed ? d.return_to.trim() || null : null,
            returned_at: d.borrowed ? d.returned_at || null : null,
        }));

        form.put(`/logs/${log.id}`, {
            preserveScroll: true,
            onSuccess: () => onClose(),
        });
    }

    return (
        <dialog ref={ref} className="ll-dialog" onClose={onClose} aria-labelledby="ll-dialog-title">
            {log && (
                <form onSubmit={submit}>
                    <h2 id="ll-dialog-title">{log.title}</h2>
                    <p className="ll-muted">{log.author ?? 'Unknown author'}</p>

                    <label className="ll-field">
                        <span>Status</span>
                        <select value={data.status} onChange={(e) => setData('status', e.target.value as ReadingStatus)}>
                            {(Object.keys(STATUS_LABEL) as ReadingStatus[]).map((s) => (
                                <option key={s} value={s}>
                                    {STATUS_LABEL[s]}
                                </option>
                            ))}
                        </select>
                        {errors.status && <small className="ll-error">{errors.status}</small>}
                    </label>

                    <label className="ll-field">
                        <span>Rating</span>
                        <select
                            value={data.rating ?? ''}
                            onChange={(e) => setData('rating', e.target.value ? Number(e.target.value) : null)}
                        >
                            <option value="">No rating</option>
                            {[1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                    {'★'.repeat(n)} ({n} of 5)
                                </option>
                            ))}
                        </select>
                        {errors.rating && <small className="ll-error">{errors.rating}</small>}
                    </label>

                    <label className="ll-field">
                        <span>Notes</span>
                        <textarea
                            rows={3}
                            maxLength={1000}
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                        />
                        {errors.notes && <small className="ll-error">{errors.notes}</small>}
                    </label>

                    <label className="ll-check">
                        <input type="checkbox" checked={data.borrowed} onChange={(e) => toggleBorrowed(e.target.checked)} />
                        <span>I borrowed this from a library</span>
                    </label>

                    {data.borrowed && (
                        <fieldset className="ll-loan-fields">
                            <legend>Loan details</legend>

                            <label className="ll-field">
                                <span>Borrowed on</span>
                                <input
                                    type="date"
                                    value={data.borrowed_at}
                                    onChange={(e) => setData('borrowed_at', e.target.value)}
                                />
                                {errors.borrowed_at && <small className="ll-error">{errors.borrowed_at}</small>}
                            </label>

                            <label className="ll-field">
                                <span>Due on</span>
                                <input
                                    type="date"
                                    value={data.due_at}
                                    min={data.borrowed_at || undefined}
                                    onChange={(e) => setData('due_at', e.target.value)}
                                />
                                {errors.due_at && <small className="ll-error">{errors.due_at}</small>}
                            </label>

                            <label className="ll-field">
                                <span>Return to</span>
                                <input
                                    type="text"
                                    maxLength={255}
                                    placeholder="e.g. School library, front desk"
                                    value={data.return_to}
                                    onChange={(e) => setData('return_to', e.target.value)}
                                />
                                {errors.return_to && <small className="ll-error">{errors.return_to}</small>}
                            </label>

                            <label className="ll-field">
                                <span>Returned on</span>
                                <input
                                    type="date"
                                    value={data.returned_at}
                                    min={data.borrowed_at || undefined}
                                    onChange={(e) => setData('returned_at', e.target.value)}
                                />
                                {errors.returned_at && <small className="ll-error">{errors.returned_at}</small>}
                            </label>
                        </fieldset>
                    )}

                    <div className="ll-dialog-actions">
                        <button type="button" className="ll-btn ghost" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="ll-btn" disabled={form.processing}>
                            {form.processing ? 'Saving…' : 'Save'}
                        </button>
                    </div>
                </form>
            )}
        </dialog>
    );
}