# Syzygy — Astrological Transit & Cosmic Alignment Planner

**Live Deployment:** [https://angular-app4-syzygy.vercel.app](https://angular-app4-syzygy.vercel.app) *(replace with your exact Vercel URL after deploying)*  
**Repository:** [https://github.com/vibrant-impact/AngularApp4](https://github.com/vibrant-impact/AngularApp4)  
**Author:** Stephanie Otteson ([Vibrant Impact](https://stephanieotteson.com))

---

## 1. Application Selection & Rationale

**Syzygy (`AngularApp4`)** was selected for production hardening, unit testing, and bundle optimization because it represents the highest architectural complexity and strongest real-world optimization opportunity among my coursework applications:

* **Substantial Bundle Optimization Potential:** Integrating `astronomy-engine` (VSOP87/ELP2000 planetary ephemeris calculations) alongside multiple Angular Material UI modules (`MatDatepicker`, `MatDialog`, `MatSnackBar`, `MatFormField`, `MatSelect`) created an initial production bundle of **875.41 kB**, making it an ideal candidate for route-level lazy loading, `@defer` block code-splitting, and pure pipe memoization.
* **Comprehensive Form & State Architecture:** Unlike simpler CRUD apps, Syzygy combines **Angular Signals** (`signal`, `computed`), both **Reactive Forms** and **Template-Driven Forms**, synchronous cross-field validation, asynchronous uniqueness validation, and simulated RxJS HTTP error handling (`throwError` / `catchError`).
* **Meaningful Test Surface:** Every layer of the application—ephemeris service logic, pure pipe formatting, SVG bi-wheel rendering, reactive and template-driven form validation, dialog error injection, and lazy-routed views—provides clear, verifiable business logic for unit testing.

---

## 2. Unit Testing Strategy (`ng test`)

The test suite uses **Jasmine** and **Karma** (`Chrome`) with isolated `TestBed` configurations, `jasmine.createSpyObj` service mocks, `fakeAsync`/`tick` timer control for async validators, and `provideRouter` route verification.

### Test Suite Coverage (18 Passing Specs)

| Spec File | Target Category | What Is Tested & Verified |
| :--- | :--- | :--- |
| `src/app/services/event.service.spec.ts` | **Service & RxJS State** | Verifies natal chart calculations (Sun, Moon, Ascendant, Chiron), `createCustomEvent()` persistence in `localStorage`, simulated HTTP `503` error emission via `simulateServerFailure`, and automatic ritual status completion when all checklist steps are checked. |
| `src/app/pipes/zodiac-degree.pipe.spec.ts` | **Pure Pipe** | Verifies ecliptic degree-to-arcminute formatting (`0` → `0°00'`, `23.34` → `23°20'`, `16.533` → `16°32'`) and safe fallback handling for `null` and `undefined` inputs. |
| `src/app/components/bi-wheel-chart/bi-wheel-chart.component.spec.ts` | **Standalone Component** | Verifies rendering of all 12 zodiac sectors, 12 natal nodes, and 12 transit nodes, plus `@Output() planetSelected` emission when toggling a planetary glyph. |
| `src/app/components/event-form/event-form.component.spec.ts` | **Reactive Form** | Verifies required-field invalidity, synchronous cross-field `validateAlignmentDateRange` (`endDate < date`), and asynchronous `validateUniqueAlignmentTitle` duplicate detection using a mocked `EventService` spy. |
| `src/app/pages/event-details/event-details.component.spec.ts` | **Template-Driven Form** | Verifies rendering of actionable ritual checklist boxes and DOM `ngModel` binding (`reminderEmail` + `intention`) submitting cleanly to `EventService.saveRitualAndReflection`. |
| `src/app/pages/event-list/event-list.component.spec.ts` | **Routed Component** | Verifies lazy-route activation on `/` via `provideRouter(routes)`, 42-cell calendar grid generation, category chip filtering, and date selection state updates. |
| `src/app/components/error-dialog/error-dialog.component.spec.ts` | **Dialog Component** | Verifies `MAT_DIALOG_DATA` dependency injection and rendering of custom error titles and messages. |
| `src/app/app.component.spec.ts` | **Application Shell** | Verifies root shell instantiation, Syzygy branding, and presence of the simulated server error toggle (`mat-slide-toggle`). |

### Running the Tests

```bash
# Run the full Jasmine/Karma unit test suite
ng test

# Run tests once in headless mode for CI verification
ng test --watch=false
```

---

## 3. Production Build & Performance Optimizations

A production build (`ng build --configuration production`) was benchmarked before and after refactoring to measure real bundle reduction:

### Before vs. After Metrics

| Metric | Baseline Production Build | Optimized Production Build | Improvement |
| :--- | :--- | :--- | :--- |
| **Initial Bundle (Raw)** | `875.41 kB` | **`486.40 kB`** | **`-389.01 kB` (`-44.4%`)** |
| **Initial Bundle (Estimated Transfer)** | `194.33 kB` | **`135.23 kB`** | **`-59.10 kB` (`-30.4%`)** |
| **Budget Warnings** | 1 warning (`> 500 kB` budget) | **0 warnings** | **Passes `< 500 kB` strict budget** |

### Optimization Techniques Implemented

1. **Route-Level Lazy Loading (`app.routes.ts`):** Converted `EventListComponent` from an eager root import into a lazy-loaded route (`loadComponent`), deferring the main planner view (`23.16 kB` raw / `6.08 kB` transfer) until route activation.
2. **Component-Level `@defer` Code Splitting (`event-list.component.html`):**
   * Wrapped `<app-event-form>` in a conditional `@defer` block so the Reactive Form and `MatDatepicker` dependencies (`102.21 kB` + `165.04 kB` + `70.09 kB` chunks) load only when the user clicks **+ Create Custom Alignment**.
   * Wrapped `<app-event-details>` in `@defer` so the Template-Driven Ritual Inspector (`35.09 kB` chunk) loads only when inspecting a specific transit card.
   * Wrapped `<app-bi-wheel-chart>` in `@defer (on idle)` (`9.71 kB` chunk) so the interactive SVG compass initializes during browser idle time after initial paint.
3. **Pure Pipe Memoization (`ZodiacDegreePipe`):** Replaced repeated template method calls (`formatDegree()`) with a standalone `pure: true` pipe so Angular caches formatted arcminute strings across change detection cycles.
4. **Production Compiler Budgets (`angular.json`):** Configured `outputHashing: "all"` and verified clean compilation within strict initial bundle budgets.

---

## 4. Setup, Build & Deployment

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/vibrant-impact/AngularApp4.git
cd AngularApp4

# 2. Install dependencies
npm install

# 3. Start the local development server
ng serve
```

Open `http://localhost:4200/` in your browser.

### Production Build & Vercel Deployment

```bash
# Generate optimized production artifacts in dist/angular-app4/browser
ng build --configuration production
```

* **Hosting Platform:** Vercel
* **Framework Preset:** Angular
* **Build Command:** `ng build --configuration production`
* **Output Directory:** `dist/angular-app4/browser`