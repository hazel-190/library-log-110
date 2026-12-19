import { Link, router, usePage } from '@inertiajs/react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';

import '../../../css/library-theme.css';
import '../../../css/library-search.css';
import '../../../css/library-sidebar.css';
import Logo from '@/components/library/logo';
import type { Chapter, SharedProps } from '@/types/library';

const queryFromUrl = (url: string) => new URLSearchParams(url.split('?')[1] ?? '').get('q') ?? '';

/** The chapters list in the sidebar. The chapter you are reading grows taller. */
function ChapterList({ chapters }: { chapters: Chapter[] }) {
    const [active, setActive] = useState<string>(chapters[0]?.slug ?? '');

    useEffect(() => {
        const sections = chapters
            .map((c) => document.getElementById(c.slug))
            .filter((el): el is HTMLElement => el !== null);
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: '-25% 0px -60% 0px' },
        );

        sections.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [chapters]);

    return (
        <div className="ll-rail" aria-label="Chapters">
            <p className="ll-rail-title">Chapters</p>
            <nav>
                {chapters.map((c) => (
                    <a
                        key={c.slug}
                        href={`#${c.slug}`}
                        className={`ll-rail-item ${active === c.slug ? 'active' : ''}`}
                        style={{ '--accent': c.accent } as CSSProperties}
                        aria-current={active === c.slug ? 'true' : undefined}
                        onClick={() => setActive(c.slug)}
                    >
                        <span className="ll-rail-top">
                            <em>{c.number}</em>
                            <strong>{c.title}</strong>
                        </span>
                        <span className="ll-rail-more">
                            <span>
                                <small>{c.years}</small>
                                <small>{c.tagline}</small>
                            </span>
                        </span>
                    </a>
                ))}
            </nav>
        </div>
    );
}

export default function Shell({ children }: { children: ReactNode }) {
    const props = usePage<SharedProps & { chapters?: Chapter[] }>().props;
    const user = props.auth?.user;
    const url = usePage().url;
    const path = url.split('?')[0];
    const chapters = path === '/' ? props.chapters : undefined;

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

    const [term, setTerm] = useState(queryFromUrl(url));
    const inputRef = useRef<HTMLInputElement>(null);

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

                <div className="ll-shell">
                    <aside className="ll-sidebar">
                        <Link href="/" className="ll-sidebar-brand">
                            <Logo size={30} />
                            Library Log
                        </Link>

                        <nav className="ll-side-links" aria-label="Main">
                            <Link href="/" className={path === '/' ? 'active' : ''}>
                                Story
                            </Link>
                            {user && (
                                <Link href="/logs" className={path.startsWith('/logs') ? 'active' : ''}>
                                    My log
                                </Link>
                            )}
                            {!user && <Link href="/login">Log in</Link>}
                            {!user && <Link href="/register">Register</Link>}
                        </nav>

                        {chapters && chapters.length > 0 && <ChapterList chapters={chapters} />}

                        {user && (
                            <div className="ll-sidebar-user">
                                <span>{user.name}</span>
                                <button type="button" onClick={() => router.post('/logout')}>
                                    Log out
                                </button>
                            </div>
                        )}
                    </aside>

                    <div className="ll-content">
                        <header className="ll-nav">
                            <div className="ll-nav-inner">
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
                                        <button
                                            type="button"
                                            className="ll-search-clear"
                                            aria-label="Clear search"
                                            onClick={clear}
                                        >
                                            ×
                                        </button>
                                    )}
                                </form>
                            </div>
                        </header>

                        <main className="ll-main">{children}</main>
                    </div>
                </div>
            </div>
        </MotionConfig>
    );
}
