# GAPS — screens/behaviors the designer table expects that current code does NOT have

Honest list. Nothing below was faked or invented in the exported HTML — where a screen
doesn't exist, no HTML file was created for it (or, where a *nearby* real state exists,
the file documents the gap inline instead of fabricating the missing part).

## DS-02 — Thanh toán & mã QR

- **No countdown timer anywhere in the checkout/payment flow.** Neither the course-detail
  CTA, nor `/don-hang/[id]`, has any countdown/expiry UI. `PaymentOrder` has no
  `expires_at` exposed to the frontend for this purpose.
- **No QR image ever rendered**, even for `payment_method=qr_auto`. The type
  `PaymentOrder.qr_payload` exists (`frontend/types/payment.ts:54`, currently just the
  order_code as a placeholder string — "chờ chọn vendor QR thật") but
  `app/(account)/don-hang/[id]/page.tsx` never reads `order.qr_payload` anywhere in the
  render tree. A qr_auto pending order (see `pay-order-pending-qr.html`) renders the
  exact same generic status card as a bank-transfer order, just without the bank-info
  card (since that block is also unconditional on `bank_transfer_info` being present,
  which is only returned for `bank_transfer_manual`). There is no `<img>`/canvas QR
  code, no vendor branding, no polling/auto-refresh for payment confirmation.

## DS-03 — Form & template hóa đơn

- **`inv-vat-form` does not exist.** Grepped the entire frontend for MST/VAT/company
  invoice fields — nothing. Matches `CLAUDE.md`'s documented gap: Product/Offer/
  Entitlement + real e-invoice vendor integration is design-only (ADR), not built.
  Neither the student order page nor any admin screen collects "cá nhân/doanh nghiệp"
  invoice details.
- **`inv-pdf-template` is not a PDF.** `GET /api/payment/admin/orders/{id}/invoice?format=pdf`
  returns a bare, unstyled HTML document (`backend/Modules/Payment/Services/
  PaymentInvoiceService.php::exportHtml()`) — no logo, no company header, no VAT
  breakdown, no page layout at all, just an `<h1>` + a 2-column key/value `<table>`.
  The exported `inv-pdf-template.html` shows this real output verbatim (fixture data
  substituted) with a warning banner explaining this. No PDF library is used at all
  for this export path.
- **`inv-excel-headers` is not an Excel file.** `format=excel` returns plain CSV
  (`exportCsv()`), 2 columns (field name / value), no sheets/styling/formulas. Exported
  as an HTML table mock with a warning banner, matching the CSV byte-for-byte.

## DS-04 — Học tập & quiz

- No gaps found. Video player, PDF download button, quiz runner (question stepper →
  submit → pass/fail review with retake), and curriculum gating (locked/unlocked
  lessons) are all implemented and were captured as real interaction, not mocked.

## DS-05 — Bài kiểm tra lớn & tracking

- **`exam-confirm` does not exist.** Clicking "Nộp bài" on the final test submits
  immediately — there is no "are you sure?" confirmation modal/step
  (`frontend/components/learning/QuizRunner.tsx` — same component handles both
  lesson quizzes and the course-level test, neither has a confirm step).
- **`exam-timeout` does not exist.** There is no visible countdown, timer, or
  time-limit UI anywhere in the test runner. No auto-submit-on-timeout behavior found
  in `QuizRunner.tsx` or `useLearningViewModel`.

## DS-06 — Dashboard & Design QA

- **`qa-404` is Next.js's built-in default not-found page**, not a custom one. No
  `app/not-found.tsx` exists in `frontend/app/`. The captured HTML shows plain English
  copy ("This page could not be found") with no CGKT branding/Vietnamese text — this is
  what a real broken link currently shows a Vietnamese-speaking user today.
- **`qa-offline` does not exist.** No service worker, no offline fallback page, no
  PWA manifest found anywhere in `frontend/`.

## Not in the designer table but worth flagging anyway

- **No course-completion certificate screen** exists anywhere in the codebase
  (searched for "certificate"/"chứng chỉ" — no matches). If the design table expects
  a certificate/diploma view after passing the final test, it needs to be designed from
  scratch (`handleTestContinue()` in `app/(learning)/hoc/[courseId]/page.tsx` just
  `router.push('/tai-khoan')` after a passing result, no intermediate screen).
- **No transactional email templates were exported.** Mail (welcome, order
  confirmation, verify email, etc.) is server-rendered Blade in the backend, not a
  Next.js route — out of scope for an HTML/CSS *frontend* snapshot tool the way this
  export works. Flagging so design doesn't assume these were covered.
- **No dark theme exists.** `frontend/app/globals.css` only defines a `:root` block —
  there is no `.dark` class or `prefers-color-scheme` handling anywhere. `tokens.html`
  shows one theme only; this is not an omission in the export, it's the real state of
  the app.
- **Login/Register form field labels are in English**, not Vietnamese ("Email address",
  "Password", "Sign in" — `components/LoginForm.tsx`), while every other screen in the
  app is Vietnamese. Exported verbatim (not "fixed") — flagging as a copy inconsistency
  worth a design/copy decision, not a missing screen.
- **News list/detail (`p-tin-tuc-list`, `p-tin-tuc-detail`) had 0 published articles**
  in the dev DB by default (empty state). One fixture article was published via the
  admin API (`Chị gái kế toán` article "5 sai lầm kế toán mới hay mắc phải khi mới vào
  nghề") purely so the list/detail layouts could be captured with real content instead
  of an empty state — this is fixture content created for this export, not existing
  editorial content.
- **`admin-orders-desktop.png` / `admin-orders.html` are very tall** — the dev DB has
  ~100 historical k6 load-test orders ("Load Test User N") mixed in with curated demo
  orders. This is real UI behavior (no pagination cap visible above the fold), just
  noting the data isn't curated.
