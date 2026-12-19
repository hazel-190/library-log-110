import { Link, router, usePage } from '@inertiajs/react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import '../../../css/library-theme.css';
import '../../../css/library-search.css';
import Logo from '@/components/library/logo';
import type { SharedProps } from '@/types/library';

const queryFromUrl = (url: string) => new URLSearchParams(url.split('?')[1] ?? '').get('q') ?? '';

export default function Shell({ children }: { children: ReactNode }) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user;
    const url = usePage().url;
    const path = url.split('?')[0];

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

    const [term, setTerm] = useState(queryFromUrl(url));
    const inputRef = useRef<HTMLInputElement>(null);

    // Keep the box in step with the address (for example after pressing Back).
    useEffect(() => {
        setTerm(queryFromUrl(url));
    }, [url]);

    function go(data: { q?: string }) {
        router.get('/', data, { preserveScroll: true, preserveState: true, only: ['savedKeys'] });
    }

    function submit(e: FormEvent) {
        e.preventDefault();
        const q = term.trim();
        if (q.length < 2) return;
        go({ q });
    }

    function clear() {
        setTerm('');
        inputRef.current?.focus();
        if (queryFromUrl(url)) go({});
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className="ll-root">
                <motion.div className="ll-progress" style={{ scaleX }} aria-hidden="true" />

                <header className="ll-nav">
                    <div className="ll-nav-inner">
                        <Link href="/" className="ll-brand">
                            <Logo size={28} />
                            Library Log
                        </Link>

                        <form className="ll-nav-search" role="search" onSubmit={submit}>
                            <svg
                                className="ll-search-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path d="M20 20l-3.5-3.5" />
                            </svg>
                            <input
                                ref={inputRef}
                                type="text"
                                enterKeyHint="search"
                                placeholder="Search books or authors"
                                aria-label="Search books"
                                autoComplete="off"
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Escape') clear();
                                }}
                            />
                            {term && (
                                <button type="button" className="ll-search-clear" aria-label="Clear search" onClick={clear}>
                                    ×
                                </button>
                            )}
                        </form>

                        <Link href="/" className={path === '/' ? 'active' : ''}>
                            Story
                        </Link>
                        {user ? (
                            <>
                                <Link href="/logs" className={path.startsWith('/logs') ? 'active' : ''}>
                                    My log
                                </Link>
                                <button type="button" onClick={() => router.post('/logout')}>
                                    Log out ({user.name})
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">Log in</Link>
                                <Link href="/register">Register</Link>
                            </>
                        )}
                    </div>
                </header>

                <main className="ll-main">{children}</main>
            </div>
        </MotionConfig>
    );
}