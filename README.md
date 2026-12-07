# CGKT — Current UI snapshot (design handoff)

Static HTML + CSS + PNG export of the **current developer UI** (Next.js App Router +
Tailwind v4 + shadcn/ui + Be Vietnam Pro), captured 2026-08-13 for the design team to
use as source-of-truth while redesigning work packages **DS-01 through DS-06**.

**This is a snapshot, not a redesign.** No product page/component was changed as part
of this export (one temporary scratch route was added to render the shadcn/ui
component gallery and deleted immediately after capture — see `ds-ui-kit.html` header
comment and `inventory.csv`).

## How to open

Open `INDEX.html` in any browser (double-click the file, or `file://` path). It links
to every exported screen, grouped by work package, with a thumbnail where a PNG
screenshot exists. Each screen's own `.html` file opens standalone too.

Only 2 things need to load relative to each HTML file: `tokens/tokens.css` (utility
classes + CSS variables) and `assets/next-styles.css` (the actual compiled Tailwind
utility CSS pulled from the running app, plus the Be Vietnam Pro `@font-face`
declarations pointing at `media/*.woff2`). No npm/build step, no server required —
just keep the folder structure intact when you unzip/copy it.

## Folder structure

```
current-ui/
  INDEX.html          ← start here
  README.md           ← this file
  GAPS.md             ← screens the designer table expects but code doesn't have
  inventory.csv        ← package / screen_id / route / source_file / html_path / states
  tokens/
    tokens.css         ← design tokens (colors, radius, type) as plain CSS vars
    tokens.html         ← visual swatches + type scale (open this for the "master kit")
  01-design-system-p1-p2/   ← DS-01: public pages, auth, account chrome, navbar/footer, UI kit
  02-payment-qr/             ← DS-02: checkout CTA, order states, admin orders
  03-invoice/                 ← DS-03: invoice download buttons + real PDF/CSV output
  04-learning-quiz/           ← DS-04: video player, PDF, quiz (fresh/pass/fail), gating
  05-exam-tracking/           ← DS-05: final test, progress views
  06-dashboard-qa/            ← DS-06: student dashboard, my courses, support, admin home, 404
  screenshots/                ← PNG captures (1440px desktop + 390px mobile where relevant),
                                 produced separately by the `tester` agent — see
                                 screenshots/notes.txt for their capture notes/observations
  assets/                     ← shared compiled CSS (next-styles.css) pulled from the dev server
  media/                      ← Be Vietnam Pro .woff2 font files referenced by next-styles.css
```

## How each screen was captured (2 methods, documented per-file)

Every exported `.html` file has an HTML comment at the top stating which method was
used, the route, the React source file(s), the persona logged in as (if any), and
which UI state it shows. Two methods were used, per the task prompt's own allowance:

- **Method A (primary, used for ~90% of screens):** a headless Chrome instance
  (`playwright-core` driving the machine's cached `/usr/bin/google-chrome`, since the
  Playwright browser download + the `claude-in-chrome` MCP extension were both
  unavailable in this environment) navigated the actual running dev stack at
  `http://cgkt.test`, waited for the page to fully hydrate (so no loading skeletons —
  real fetched data), then captured the real DOM (`document.documentElement.outerHTML`)
  after stripping `<script>` tags and Next.js dev-only injected elements, and rewriting
  the stylesheet `<link>` to point at the local `assets/next-styles.css` copy. This is
  the real rendered markup and real Tailwind classes — not hand-reconstructed.
- **Method (documentation variant, DS-03 `inv-pdf-template.html` / `inv-excel-headers.html`):**
  the real backend response bytes (`GET /api/payment/admin/orders/{id}/invoice?format=pdf|excel`)
  were fetched directly and are shown verbatim (order/customer swapped for fixture
  values) inside a wrapper page with a warning banner explaining what's real vs. what's
  missing (see GAPS.md — neither is an actual PDF/Excel file today).

No screen in this export was hand-drawn from imagination — where a real interactive
state required scripted browser interaction (logging in, submitting a quiz, confirming
a payment order as admin), that interaction is described in the file's header comment.

## Fixture data / accounts used

Dev/staging seeder `Modules\Core\Database\Seeders\CoreDatabaseSeeder`
(password `Password123!` for all):

| Email | Role | Notes |
|---|---|---|
| `admin.test@cgkt.local` | admin | used for `/admin/*` screens |
| `hocvien.moi@cgkt.local` | student | primary student persona — courses purchased/confirmed/rejected/refunded live-created via the app's own APIs during this export (not direct DB writes) to get every payment-order status; also used for the full learning/quiz/exam flow |
| `hocvien.dahoc@cgkt.local` | student | has pre-existing active access, used for the "already entitled / Vào học" CTA state |
| `hocvien.hethan@cgkt.local` | student | has expired access, used for `pay-order-pending-qr` (renewal order) |

**No real student PII, production credentials, or real bank account numbers are
included anywhere in this export.** The bank transfer info shown in
`pay-order-pending-bank.html` / `pay-checkout-cta.html` etc. is already the backend's
own demo placeholder (`Ngân hàng Demo` / STK `0000000000` / `CTK CGKT DEMO` — see
`backend/Modules/Payment/config/config.php`), not masked-after-the-fact real data.

One fixture news article was published via the admin API purely so `p-tin-tuc-list` /
`p-tin-tuc-detail` could be captured with real content instead of an empty list (the
dev DB had 0 published articles by default).

## Design tokens

Open `tokens/tokens.html` for the full color/radius/type reference, extracted from
`frontend/app/globals.css` (`@theme` block). Only one theme exists (light) — see
GAPS.md.

## Gaps

See `GAPS.md` for the full honest list of designer-requested items that don't exist in
current code (QR image/countdown, exam confirm/timeout modals, VAT invoice form,
offline screen, custom 404, certificate screen, etc.) — nothing was invented to fill
these gaps.
