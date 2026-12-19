import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import '../../../css/library-theme.css';
import '../../../css/library-auth.css';
import Logo from '@/components/library/logo';

export default function AuthShell({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="ll-root">
            <Head title={title} />

            <div className="ll-auth">
                <div
                    className="ll-auth-shelf"
                    aria-hidden="true"
                    style={{
                        backgroundImage: "url('/images/library-bg.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                />

                <div className="ll-auth-panel">
                    <div className="ll-auth-brand">
                        <Logo size={64} />
                        <h1 className="ll-display">Library Log</h1>
                        <p>Keep track of the books you want to read, are reading, and have finished.</p>
                    </div>
                    <div className="ll-auth-card">{children}</div>
                </div>
            </div>
        </div>
    );
}