# Library Log

**IT 110 – Web Systems and Technologies · Final Project · 1st Semester A.Y. 2025-2026**
Caraga State University · College of Computing and Information Sciences

Library Log is a single-page web app for students who read. It tells a story of four literary eras using live data from the Open Library API, and gives every student a personal, login-protected reading log with full CRUD, including a tracker for books borrowed from a library.

- **Git repository:** https://github.com/hazel-190/library-log-110
- **Section / group:** IT 110 CSIJ1

---

## 1. Project overview

**Objective:** build a full-stack single-page application with Laravel, React and Inertia.js that fetches public API data, presents it as a narrative, and lets authenticated users manage their own content.

| Brief requirement | How Library Log meets it |
|-------------------|--------------------------|
| Laravel + React + Inertia.js | Official Laravel React starter kit (TypeScript) |
| PostgreSQL | `DB_CONNECTION=pgsql`, database `library_log` |
| UI library | Tailwind CSS plus a custom green theme |
| Animation library (optional) | Framer Motion |
| Public API with narrative potential | Open Library (section 2) |
| Fetch with Laravel's HTTP client | `OpenLibraryService` (section 3) |
| Cache with a justified duration, plus fallback | 6 hours for chapters; stale copy, seeded books, and a 5-minute pause after a failure (section 3) |
| Pagination or lazy loading, load times before/after | "Show more" per chapter, lazy images, paginated log (section 7) |
| Narrative theme: 3+ ordered sections, intro, transitions | 4 chapters on the Story page, with intro and transitions (section 2) |
| Registration, login, logout; protected CRUD; own records only | Laravel Fortify via starter kit, email verification, `ReadingLogPolicy` (section 4) |
| Explain cookies, sessions and requests | Section 4 |
| Custom CRUD with controllers, models, migrations, Inertia | `reading_logs` with loan tracking (section 5) |
| Data consistency and error handling | Section 6 |
| Responsive design | Tested at desktop and phone widths |
| Git history, README, test-case table, work distribution, AI disclosure | This file and the project report |

---

## 2. The story and API choice

**Theme:** a reading journey through time, ordered chronologically, shown on the **Story page**. The four chapters are listed in a sidebar; clicking one expands it to show its years and description, and its books appear beside it with cover, title and author.

| # | Chapter | Years | Idea |
|---|---------|-------|------|
| 1 | The Age of Classics | 1700–1899 | When the novel became a household habit |
| 2 | The Rise of Imagination | 1800–1949 | Writers start asking "what if" |
| 3 | The Modern Mind | 1950–1999 | Identity, memory and power |
| 4 | The Digital Page | 2000–2025 | Fantasy for a connected world |

- **Thematic styling:** library-green palette, a book logo and background image, a different accent colour per chapter, book covers as imagery.
- **Guided content:** an introduction, and a description and transition line for every chapter.
- **Logical grouping:** books are grouped by era using their first-publication year, and ordered by popularity inside each chapter.

**Why Open Library:** it is free, needs no API key, and every book carries a publication year, so books naturally form a timeline. Covers make the pages visual. A reading journey is a story, not just a table.

**Search:** a search bar stays at the top of the page. Typing a title or author and pressing Enter shows matching books; the X clears the results. Any result can be added to the user's log.

---

## 3. API integration, caching and error handling

| Data | Cache time | Justification |
|------|-----------|---------------|
| Chapter books | **6 hours** (`OPEN_LIBRARY_CACHE_HOURS`) | The catalogue changes slowly, so a long cache keeps pages fast without going stale |
| Search results | **1 hour** | Search terms vary, and results can change sooner |

If the API fails, the service falls back in this order:

1. the cached copy,
2. an older "stale" copy,
3. the seeded books stored in the project (`database/fallback/books.json`).

After a failure, the app **pauses calls to Open Library for 5 minutes**, so pages do not hang while waiting for an API that is down. The page shows a notice when it is using saved books, and search falls back to the same saved list. **Backup data for demos:** the seeded books let the whole app run with no internet.

**Lazy loading and pagination:** each chapter loads a limited number of books with a "Show more" button; cover images load lazily; the reading log is paginated.

---

## 4. Authentication, cookies, sessions and requests

- **Register, login, logout:** from the Laravel React starter kit (Fortify). Passwords are hashed with bcrypt. The login, register and reset pages use a custom green design.
- **Email verification:** after registering, the system sends a verification link by email (Gmail SMTP). The account is verified once the user clicks it.
- **Password reset:** the user enters their email and receives a 6-digit code, valid for 10 minutes, then chooses a new password. The answer is the same whether or not the email has an account.
- **Session:** after login, Laravel creates a session stored in the `sessions` table (`SESSION_DRIVER=database`). The browser holds only a session id.
- **Cookies:** `laravel_session` (encrypted) identifies the logged-in user on every request. `XSRF-TOKEN` holds the CSRF token; Inertia sends it back in the `X-XSRF-TOKEN` header on every POST, PUT and DELETE, and Laravel rejects requests without a valid token.
- **Requests:** a page visit is a GET handled by a controller that returns an Inertia response. Saving, editing and removing use POST, PUT and DELETE through Inertia, which swaps the page without a full reload.
- **Protected routes:** every page except login, register and password reset requires login. Logging out returns the user to the login page.
- **Ownership:** `ReadingLogPolicy` lets a user update or delete only their own records. Anyone else gets a 403.

**How to demonstrate this:** in Chrome DevTools open *Application → Cookies* to show `laravel_session` and `XSRF-TOKEN`, and show the `sessions` table in pgAdmin.

---

## 5. Database design and CRUD

Table `reading_logs` (one row per book per user):

| Column group | Purpose |
|--------------|---------|
| `user_id` | Owner (foreign key, cascade delete) |
| Book details (key, title, author, cover, first publish year, chapter) | Snapshot of the API data |
| `status` | `want`, `reading` or `finished` |
| `rating` | 1 to 5, optional |
| `notes` | Personal notes |
| Library loan fields | When the book was borrowed, when it is due, where to return it, and when it was returned |

A book can only be in a user's log once.

| Operation | Where in the app |
|-----------|------------------|
| Create | "Add to my log" on a book card or a search result |
| Read | My log, with All / Want to read / Reading / Finished tabs and counts |
| Update | Edit window: status, rating (1 to 5 stars), notes, and the loan details; **Mark returned** for borrowed books |
| Delete | Remove a book from the log |

**Borrowed books:** in the Edit window, ticking "I borrowed this from a library" lets the user enter the borrowed date, due date and where to return the book (for example, CSU Main Library). The book then shows a badge such as "Due in 3 days", turning red as "Overdue" after the due date. **Mark returned** closes the loan.

---

## 6. Data consistency and error handling

- **Changed or missing API data:** book details are copied into the log row when saved, so an entry still works if the API later changes or removes that book.
- **API failure:** handled by the cache, fallback and 5-minute pause in section 3, with a visible notice and no crash.
- **Input validation:** Laravel validates every form (required fields, rating range, notes length, duplicate books) and the errors appear next to the fields.
- **Email failure:** if an email cannot be sent, the user sees a message instead of an error page.
- **Search:** queries must be a sensible length and results are cached.

---

## 7. Performance (load times)

Measure with Chrome DevTools → Network → *Load*.

| Scenario | Server time (ms) | Browser load (ms) |
|----------|-----------------|-------------------|
| Before optimization: cache empty (`php artisan cache:clear`) | [FILL IN] | [FILL IN] |
| After optimization: cached | [FILL IN] | [FILL IN] |

---

## 8. Tech stack

| Layer | Tool |
|-------|------|
| Backend | Laravel (official React starter kit), PHP |
| Database | PostgreSQL |
| Frontend | React, TypeScript, Inertia.js, Vite |
| Styling | Tailwind CSS and a custom theme |
| Animation | Framer Motion |
| Authentication | Laravel Fortify, Gmail SMTP for emails |
| Testing | Pest |
| External API | Open Library |

---

## 9. Setup instructions

### Requirements
- PHP 8.3 or newer (tested on 8.5) with `pdo_pgsql`, `pgsql`, `curl`, `mbstring`, `openssl`, `fileinfo`, `zip`
- Composer
- Node.js 20 or newer
- PostgreSQL
- Git

> **Windows:** the lightweight PHP installed by `laravel new` has no PostgreSQL driver. Use a full PHP build and enable `pdo_pgsql` and `pgsql` in `php.ini`. Check with `php -m | findstr pgsql`. Keep the project outside OneDrive (for example `C:\Projects`).

### Clone the repository

Open PowerShell or the VS Code terminal:

```powershell
git clone https://github.com/hazel-190/library-log-110.git
cd library-log-110
```

### Install dependencies

Install the PHP and JavaScript dependencies:

```powershell
composer install
npm.cmd install
```

### Create your local environment file

Copy the example configuration:

```powershell
Copy-Item .env.example .env
```

Generate your application's encryption key:

```powershell
php artisan key:generate
```

### Configure PostgreSQL

1. Open PostgreSQL using pgAdmin or your preferred PostgreSQL tool.
2. Create a new database named `library_log`.
3. Open the project's `.env` file in VS Code.
4. Update the database settings using your own PostgreSQL credentials:

```dotenv
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=library_log
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

Replace `your_password` with your local PostgreSQL password.

Also add these lines to `.env`:

```dotenv
APP_TIMEZONE=Asia/Manila
SESSION_DRIVER=database
CACHE_STORE=database
OPEN_LIBRARY_URL=https://openlibrary.org
OPEN_LIBRARY_CACHE_HOURS=6
```

The `.env` file is local to your computer and must never be committed to Git.

### Set up email (verification link and password-reset code)

Library Log sends two kinds of email: the **verification link** after registering and the **6-digit reset code** for "Forgot password". The app sends them through a Gmail account using SMTP. Each person who runs the project sets this up in their own `.env` file, because `.env` is never uploaded to GitHub.

**1. Turn on 2-Step Verification** for the Gmail account that will send the emails.
- Go to <https://myaccount.google.com>, click **Security & sign-in**, then **2-Step Verification**, and turn it on.

**2. Create an app password.**
- Open <https://myaccount.google.com/apppasswords>.
- Type `Library Log` as the app name and click **Create**.
- Copy the 16-character password Google shows. It appears only once.
- Remove the spaces when you paste it, so `abcd efgh ijkl mnop` becomes `abcdefghijklmnop`.

**3. Put it in `.env`.** Replace any existing `MAIL_` lines with:

```dotenv
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=youraddress@gmail.com
MAIL_PASSWORD=abcdefghijklmnop
MAIL_FROM_ADDRESS=youraddress@gmail.com
MAIL_FROM_NAME="Library Log"
```

- `MAIL_USERNAME` and `MAIL_FROM_ADDRESS` must both be the full Gmail address.
- `MAIL_PASSWORD` is the 16-character app password, **not** the normal Gmail password. Use no spaces and no quotes.

**4. Restart the app.** Stop `composer run dev` with `Ctrl + C`, then run:

```powershell
php artisan config:clear
composer run dev
```

**5. Test it.**
- Register a new account with a real email address. The verification email should arrive within a minute. Check the **Spam** folder too.
- Click the link in the email (on the same computer that runs the app, because it opens `localhost:8000`).
- To test the reset code, log out, click **Forgot password?**, and enter the email. A 6-digit code should arrive.

**If the email does not arrive**

| Problem | Fix |
|---------|-----|
| No "App passwords" page in your Google account | 2-Step Verification is not on yet. Turn it on first. School and work accounts may block app passwords; use a personal Gmail account |
| "Username and Password not accepted" | The app password has a typo or spaces, or `MAIL_USERNAME` is not the full address. Create a new app password |
| No error, but nothing arrives | Check Spam, then read the bottom of `storage/logs/laravel.log` for the real error |
| You changed `.env` but nothing changed | Run `php artisan config:clear` and restart `composer run dev` |
| You are a teammate running a cloned copy | Your own `.env` needs these lines too. Fill in your own Gmail and app password |

**Testing without real email:** set `MAIL_MAILER=log`. Emails are then written to `storage/logs/laravel.log` instead of being sent. Open that file, search for `verify`, and copy the link into your browser. This is useful for development but will not send mail to real inboxes.

**Security:** never share the app password, put it in the README, or commit `.env`. If it leaks, delete it at <https://myaccount.google.com/apppasswords> and create a new one.

### Run database migrations

Create the required database tables:

```powershell
php artisan migrate
```

### Start the application

Run the development environment:

```powershell
composer run dev
```

This starts the configured Laravel development processes.

Open the application at:

<http://127.0.0.1:8000>

### Optional: Run automated tests

```powershell
php artisan test
```

---

## 10. Project structure (main parts)

```
app/Http/Controllers/     story, reading log and password-reset controllers
app/Http/Requests/        validation for the reading log
app/Models/               ReadingLog
app/Policies/             ReadingLogPolicy
app/Services/             Open Library service (cache, fallback, pause)
database/fallback/        seeded backup books
database/migrations/      reading_logs table and loan fields
resources/css/            theme and edit-window styles
resources/js/pages/       Story page, My log, login, register, reset
resources/js/components/  sidebar, book cards, search bar, edit window
routes/web.php
tests/Feature/            CRUD, authorization, fallback, search, loans, reset
```

---

## 11. Technical implementation, challenges and solutions

| Challenge | Solution |
|-----------|----------|
| `could not find driver` when migrating to PostgreSQL | The lightweight PHP had no PostgreSQL driver; we installed a full PHP and enabled `pdo_pgsql` and `pgsql` |
| Project failed to install inside a OneDrive folder | Moved the project to `C:\Projects` |
| Newer starter kit has no `routes/auth.php` | Removed the `require` and kept only `settings.php` |
| Login page looked narrow with a Laravel logo | The kit wraps auth pages in its own layout; each auth page now overrides it |
| Verification emails never arrived | `MAIL_MAILER` was set to `log`; switched to Gmail SMTP with an app password |
| Text in the Edit window was invisible (light text on a white box) | Added dark, readable styles for the Edit window and its fields |
| API outage during a demo, or repeated failures slowing pages | Cache, stale copy, seeded books, and a 5-minute pause after a failure |
| Users editing each other's records | `ReadingLogPolicy` plus tests that expect 403 |

---

## 12. Test cases

Automated tests are in `tests/Feature`.

| # | Test | Expected result | Actual result |
|---|------|-----------------|---------------|
| 1 | Guest opens the app or My log | Redirected to login | [FILL IN] |
| 2 | Register a new account | Verification email is sent | [FILL IN] |
| 3 | Click the verification link, then log in | Account verified, Story page opens | [FILL IN] |
| 4 | Add a book to the log | Entry appears in My log, button shows "In your log" | [FILL IN] |
| 5 | Add the same book twice | Not added twice | [FILL IN] |
| 6 | Search a title and press Enter, then click X | Results shown, then cleared | [FILL IN] |
| 7 | Edit status, rating and notes | Changes saved | [FILL IN] |
| 8 | Mark a book as borrowed with a due date in 3 days | Badge "Due in 3 days" | [FILL IN] |
| 9 | Borrowed book past its due date | Red "Overdue" badge | [FILL IN] |
| 10 | Click Mark returned | Loan closed | [FILL IN] |
| 11 | Remove a book | Book removed from the log | [FILL IN] |
| 12 | Edit or delete another user's entry | 403 Forbidden | [FILL IN] |
| 13 | API unavailable | Saved books and a notice are shown | [FILL IN] |
| 14 | Forgot password with a wrong / right code | Error / password changed | [FILL IN] |
| 15 | Log out | Redirected to the login page | [FILL IN] |
| 16 | Open at phone width | Layout fits, no sideways scrolling | [FILL IN] |

---

## 13. Limitations

- Loan details (due date, return location) are typed in by the user. The app is not connected to any library's catalogue or borrowing system.
- There are no automatic reminders; due dates and overdue badges appear when the app is opened.
- Verification and reset emails need a configured mail account.

---

## 14. Team and work distribution

| Member | Role | Main work |
|--------|------|-----------|
| Lean Morandante | Project Lead / Quality Assurance Lead | Coordination, user-flow testing, automated tests, `ReadingLog` model, policy and migration |
| Hazel Ann Negros | Technical Lead (Backend) | Open Library service, caching and fallback, authentication, email, routes |
| Jared Alquizar | Technical Lead (Frontend) | Story page, search, My log, Edit window, loan interface |
| Christen Joy D. Dadios | Documentation & Styling Lead | Theme, background, responsive design, README and report |

---

## 15. Disclosure of AI tools, templates and borrowed code

- **Starter kit:** the official Laravel React starter kit (authentication, Inertia setup, base project).
- **AI assistance:** Claude (Anthropic) was used to generate the first version of the application code, styling, tests, README and presentation script, and to help debug setup problems. The group reviewed, ran and modified the code. Each member's contribution is listed in section 14.
- **Libraries:** Laravel, React, Inertia.js, Tailwind CSS, Framer Motion, Pest.
- **Fonts:** custom fonts loaded from Google Fonts.
- **Data and images:** book data and covers from [Open Library](https://openlibrary.org).

---

## License

For academic use in IT 110. Laravel is open-source software licensed under the [MIT license](https://opensource.org/licenses/MIT).
