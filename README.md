# Library Log

**IT 110 – Web Systems and Technologies · Final Project · 1st Semester A.Y. 2025-2026**
Caraga State University · College of Computing and Information Sciences

Library Log is a single-page web app for students who read. It tells a story of four literary eras using live data from the Open Library API, and gives every student a personal, login-protected reading log with full CRUD.

- **Git repository:** https://github.com/hazel-190/library-log-110
- **Section / group:** IT 110 CSIJ1

---

## 1. Project overview

**Objective:** build a full-stack single-page application with Laravel, React and Inertia.js that fetches public API data, presents it as a narrative, and lets authenticated users manage their own content.

| Brief requirement | How Library Log meets it |
|-------------------|--------------------------|
| Laravel + React + Inertia.js | Official Laravel React starter kit (TypeScript) |
| PostgreSQL | `DB_CONNECTION=pgsql`, database `library_log` |
| UI library | Tailwind CSS plus a custom green theme (`resources/css/library-theme.css`) |
| Animation library (optional) | Framer Motion: scroll progress bar, edit dialog |
| Public API with narrative potential | Open Library (see section 2) |
| Fetch with Laravel's HTTP client | `app/Services/OpenLibraryService.php` |
| Cache with a justified duration, plus fallback | 6 hours for chapters; stale cache, then seeded books (section 3) |
| Pagination or lazy loading, load times before/after | "Show more" per chapter, lazy images, paginated log (section 7) |
| Narrative theme: 3+ ordered sections, intro, transitions | 4 chapters, intro text, transition lines (section 2) |
| Registration, login, logout; protected CRUD; own records only | Laravel Fortify via starter kit; `ReadingLogPolicy` (section 4) |
| Explain cookies, sessions and requests | Section 4 |
| Custom CRUD with controllers, models, migrations, Inertia | `reading_logs` (section 5) |
| Data consistency and error handling | Section 6 |
| Responsive design | Tested at desktop and phone widths |
| Git history, README, test-case table, work distribution, AI disclosure | This file and the project report |

---

## 2. The story and API choice

**Theme:** *Four eras, one shelf.* A reading journey through time, ordered chronologically.

| # | Chapter | Years | Idea |
|---|---------|-------|------|
| 1 | The Age of Classics | 1700–1899 | When the novel became a household habit |
| 2 | The Rise of Imagination | 1800–1949 | Writers start asking "what if" |
| 3 | The Modern Mind | 1950–1999 | Identity, memory and power |
| 4 | The Digital Page | 2000–2025 | Fantasy for a connected world |

- **Thematic styling:** library-green palette with a brass accent, serif display font (Fraunces), a different accent colour per chapter, book covers as imagery.
- **Guided content:** an introduction, a chapter index, and an intro paragraph and tagline for every chapter, with a transition line between chapters.
- **Logical grouping:** books are grouped by era using their first-publication year, and ordered by popularity (number of editions) inside each chapter.

**Why Open Library:** it is free, needs no API key, and every book carries a publication year, so books naturally form a timeline. Covers make the pages visual. A reading journey is a story, not just a table.

---

## 3. API integration, caching and error handling

| Data | Cache time | Justification |
|------|-----------|---------------|
| Chapter books | **6 hours** (`OPEN_LIBRARY_CACHE_HOURS`) | The catalogue changes slowly, so 6 hours keeps pages fast without going stale |
| Search results | **1 hour** | Search terms vary, and results can change sooner |

If the API fails, the service falls back in this order:

1. the cached copy,
2. an old "stale" copy kept forever,
3. the seeded books in `database/fallback/books.json`.

The page shows a notice when it is using saved books, and search falls back to the same seeded list. Requests use an 8-second timeout and 2 retries. **Backup data for demos:** the seeded books let the whole app run with no internet.

**Lazy loading and pagination:** each chapter loads 8 books and has a "Show more from this era" button; cover images use `loading="lazy"`; the reading log is paginated (8 per page).

---

## 4. Authentication, cookies, sessions and requests

- **Register, login, logout:** from the Laravel React starter kit (Fortify). Passwords are hashed with bcrypt. The login, register and reset pages use a custom green design.
- **Session:** after login, Laravel creates a session stored in the `sessions` table (`SESSION_DRIVER=database`). The browser holds only a session id.
- **Cookies:** `laravel_session` (encrypted) identifies the logged-in user on every request. `XSRF-TOKEN` holds the CSRF token; Inertia sends it back in the `X-XSRF-TOKEN` header on every POST, PUT and DELETE, and Laravel rejects requests without a valid token.
- **Requests:** a page visit is a GET handled by a controller that returns an Inertia response. Saving, editing and removing use POST, PUT and DELETE through Inertia, which swaps the page without a full reload.
- **Protected routes:** every page except login, register and password reset requires the `auth` middleware. Logging out returns the user to the login page.
- **Ownership:** `ReadingLogPolicy` lets a user update or delete only their own records. Anyone else gets a 403.
- **Password reset:** the user enters their email and receives a 6-digit code (stored hashed in the cache, valid 10 minutes, 5 tries). The response is the same whether or not the email exists.

**How to demonstrate this:** in Chrome DevTools open *Application → Cookies* to show `laravel_session` and `XSRF-TOKEN`, and show the `sessions` table in pgAdmin.

---

## 5. Database design and CRUD

Table `reading_logs` (one row per book per user):

| Column | Purpose |
|--------|---------|
| `user_id` | Owner (foreign key, cascade delete) |
| `work_key`, `title`, `author`, `cover_id`, `first_publish_year`, `chapter` | Snapshot of the API data |
| `status` | `want`, `reading` or `finished` |
| `rating` | 1 to 5, optional |
| `notes` | Personal notes, up to 1000 characters |

`(user_id, work_key)` is unique, so a book can only be in a user's log once.

| Operation | Route | Where in the app |
|-----------|-------|------------------|
| Create | `POST /logs` | "Add to my log" on a book card |
| Read | `GET /logs` | My log page, with status filters and pagination |
| Update | `PUT /logs/{log}` | Edit dialog: status, rating, notes |
| Delete | `DELETE /logs/{log}` | Remove (asks for a second click to confirm) |

---

## 6. Data consistency and error handling

- **Changed or missing API data:** book details are copied into the log row when saved, so an entry still works if the API later changes or removes that book.
- **API failure:** handled by the cache and fallback chain in section 3, with a visible notice and no crash.
- **Input validation:** Laravel form requests check every field (required title and status, rating 1 to 5, notes length, duplicate books) and the errors appear next to the fields.
- **Email failure:** if the reset email cannot be sent, the user sees a message instead of an error page.
- **Search:** queries must be 2 to 100 characters and are rate-limited by the cache.

---

## 7. Performance (load times)

Measure with the Books page footer ("loaded in X ms") and with Chrome DevTools → Network → *Load*.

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
| Authentication | Laravel Fortify |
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

The `.env` file is local to your computer and must never be committed to Git.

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


## 10. Project structure

```
app/
  Http/Controllers/   StoryController, ReadingLogController, PasswordCodeController
  Http/Requests/      StoreReadingLogRequest, UpdateReadingLogRequest
  Models/             ReadingLog
  Policies/           ReadingLogPolicy
  Services/           OpenLibraryService
config/narrative.php  chapters, story text, cache settings
database/
  fallback/books.json seeded backup books
  migrations/         reading_logs table
resources/
  css/library-theme.css
  js/pages/           story, library/index, auth/login, auth/register, auth/password-code
  js/components/library/  shell, book-card, book-search, chapter-section, log-dialog, logo, auth-shell
routes/web.php
tests/Feature/        CRUD, authorization, API fallback, search, password code
```

---

## 11. Technical implementation, challenges and solutions

| Challenge | Solution |
|-----------|----------|
| `could not find driver` when migrating to PostgreSQL | The lightweight PHP had no PostgreSQL driver; we installed a full PHP and enabled `pdo_pgsql` and `pgsql` |
| Project failed to install inside a OneDrive folder | Moved the project to `C:\Projects` |
| Newer starter kit has no `routes/auth.php` | Removed the `require` and kept only `settings.php` |
| Login page looked narrow with a Laravel logo | The kit wraps auth pages in its own layout; each auth page now sets `layout = (page) => page` |
| API outage during a demo | Cache, stale cache and seeded fallback books |
| Users editing each other's records | `ReadingLogPolicy` plus tests that expect 403 |
| [ADD YOUR OWN] | [ADD YOUR OWN] |

---

## 12. Test cases

Automated tests are in `tests/Feature`. Fill in the **Actual result** column from your own run.

| # | Test | Expected result | Actual result |
|---|------|-----------------|---------------|
| 1 | Guest opens `/` or `/logs` | Redirected to login | [FILL IN] |
| 2 | Register, then log in | Account created, redirected to Books | [FILL IN] |
| 3 | Add a book to the log | Entry appears in My log | [FILL IN] |
| 4 | Add the same book twice | Rejected: "already in your log" | [FILL IN] |
| 5 | Empty title, or rating of 9 | Validation errors | [FILL IN] |
| 6 | Edit status, rating and notes | Changes saved | [FILL IN] |
| 7 | Edit another user's entry | 403 Forbidden | [FILL IN] |
| 8 | Delete own entry / another user's | Removed / 403 Forbidden | [FILL IN] |
| 9 | API unavailable | Saved books and a notice are shown | [FILL IN] |
| 10 | Search "dune" | Matching books with a cover or placeholder | [FILL IN] |
| 11 | Reset password with wrong / right code | Error / password changed | [FILL IN] |
| 12 | Log out | Redirected to the login page | [FILL IN] |
| 13 | Open at phone width | Layout fits, no sideways scrolling | [FILL IN] |

---

## 13. Limitations

- The app is not connected to any library's catalogue or borrowing system; book data comes only from Open Library.
- Password reset emails need a configured mail account; otherwise the code goes to the log file.

---

## 14. Team and work distribution

| Member         | Role | Main files |
|----------------|------|------------|
| Lean Morandante| Project Lead / Quality Assurance Lead | `ReadingLog` model, policy, requests, controller, migration, `tests/` |
|Hazel Ann Negros| Technical Lead (Backend) | `OpenLibraryService`, `StoryController`, `PasswordCodeController`, `routes/web.php`, `config/narrative.php` |
|Jared Alquizar | Technical Lead (Frontend) | `story.tsx`, `library/index.tsx`, `log-dialog.tsx`, `book-search.tsx`, `types/library.ts` |
| Christen Joy D.dadios| Documentation & Styling Lead | `library-theme.css`, `shell`, `book-card`, `chapter-section`, auth pages, README and report |

---

## 15. Disclosure of AI tools, templates and borrowed code

- **Starter kit:** the official Laravel React starter kit (authentication, Inertia setup, base project).
- **AI assistance:** Claude (Anthropic) was used to generate the first version of the application code, theme, tests and this README, and to help debug setup problems. The group reviewed, ran and modified the code. [DESCRIBE WHAT EACH MEMBER CHANGED, AND LIST ANY OTHER AI TOOLS USED]
- **Libraries:** Laravel, React, Inertia.js, Tailwind CSS, Framer Motion, Pest.
- **Fonts:** Fraunces and Public Sans (Google Fonts).
- **Data and images:** book data and covers from [Open Library](https://openlibrary.org).

---

## License

For academic use in IT 110. Laravel is open-source software licensed under the [MIT license](https://opensource.org/licenses/MIT).
