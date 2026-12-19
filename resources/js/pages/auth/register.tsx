import { Link, useForm } from '@inertiajs/react';

import AuthShell from '@/components/library/auth-shell';

export default function Register() {
    const form = useForm({ name: '', email: '', password: '', password_confirmation: '' });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        form.post('/register', { onFinish: () => form.reset('password', 'password_confirmation') });
    }

    const field = (
        name: 'name' | 'email' | 'password' | 'password_confirmation',
        label: string,
        type = 'text',
        autoComplete?: string,
    ) => (
        <>
            <input
                type={type}
                className="ll-input"
                placeholder={label}
                aria-label={label}
                autoComplete={autoComplete}
                value={form.data[name]}
                onChange={(e) => form.setData(name, e.target.value)}
            />
            {form.errors[name] && <small className="ll-error">{form.errors[name]}</small>}
        </>
    );

    return (
        <AuthShell title="Create account">
            <form onSubmit={submit} className="ll-auth-form">
                <h2 className="ll-display">Create your account</h2>
                {field('name', 'Full name', 'text', 'name')}
                {field('email', 'Email address', 'email', 'email')}
                {field('password', 'Password', 'password', 'new-password')}
                {field('password_confirmation', 'Confirm password', 'password', 'new-password')}

                <button type="submit" className="ll-btn leaf block" disabled={form.processing}>
                    {form.processing ? 'Creating…' : 'Create account'}
                </button>

                <hr className="ll-rule" />

                <Link href="/login" className="ll-auth-link">
                    Already have an account? Log in
                </Link>
            </form>
        </AuthShell>
    );
}
