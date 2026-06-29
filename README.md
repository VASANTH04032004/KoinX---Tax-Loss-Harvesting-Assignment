# KoinX---Tax-Loss-Harvesting-Assignment
# 💰 Tax Loss Harvesting Tool

A responsive React application that helps users optimise their tax liability by simulating the impact of harvesting capital losses from their crypto portfolio — built as part of a frontend engineering assignment.

🔗 **Live Demo:** [your-app.vercel.app](https://koin-x-tax-loss-harvesting-assignme-wine.vercel.app/)

---

## 📸 Screenshots

### Default View — Pre & After Harvesting Cards
![Default View]<img width="1920" height="1080" alt="Screenshot 2026-06-29 124251" src="https://github.com/user-attachments/assets/9770d636-c8e1-4773-b90f-cec804436997" />

### Holdings Selected — Real-time Update
![After Selection]<img width="1920" height="1080" alt="Screenshot 2026-06-29 130232" src="https://github.com/user-attachments/assets/0f7a9c85-0966-4f74-ab70-5b4ae092e8f6" />



### Mobile View
![Mobile]<img width="640" height="1386" alt="WhatsApp Image 2026-06-29 at 12 57 35 PM" src="https://github.com/user-attachments/assets/d75c374f-1094-415d-b028-8acac9c9c273" />


---

## ✨ Features

- **Pre Harvesting card** — displays capital gains (profits, losses, net) for short-term and long-term from a mock API
- **After Harvesting card** — mirrors pre-harvesting initially; updates in real-time as holdings are selected
- **Savings banner** — shows "🎉 Your taxable capital gains are reduced by ₹X" only when after-harvesting gains are lower than pre-harvesting gains
- **Holdings table** — sortable by Short-Term gain, checkboxes with indeterminate state, "Amount to Sell" populates on selection
- **"How it works?" popover** — step-by-step guide with pro tip, closes on outside click
- **Collapsible disclaimer** — full-width expandable banner with all important notes
- **Abbreviated numbers** — values display as ₹25.31M / ₹104.39K with hover tooltips showing the full number
- **Animated number counter** — After Harvesting card values count up/down smoothly on change
- **Micro-interactions** — checkbox spring bounce, ripple on click, row hover effects, slide-in animations
- **Skeleton loaders** — shown during API fetch
- **Mobile responsive** — cards stack, table scrolls horizontally

---

## 🗂️ Folder Structure

```
src/
├── api/
│   ├── capitalGainsApi.js       # Mock capital gains API (800ms delay)
│   └── holdingsApi.js           # Mock holdings API (1000ms delay)
│
├── components/
│   ├── GainsCard.jsx            # Reusable card (Pre / After Harvesting)
│   ├── GainsRow.jsx             # Single row inside a gains card
│   ├── HoldingsTable.jsx        # Table with sort, view all, select all
│   ├── HoldingRow.jsx           # Individual holding row with all interactions
│   ├── HowItWorksPopover.jsx    # Popover triggered by "How it works?" link
│   ├── DisclaimerBanner.jsx     # Collapsible full-width disclaimer
│   ├── Tooltip.jsx              # Reusable hover tooltip component
│   ├── SkeletonCard.jsx         # Loading skeleton for gains cards
│   └── SkeletonTable.jsx        # Loading skeleton for table rows
│
├── context/
│   └── HarvestingContext.jsx    # Global state — selected holdings, computed gains
│
├── hooks/
│   └── useAnimatedValue.js      # Smooth number count-up/down animation hook
│
├── utils/
│   └── numberFormat.js          # abbreviateNumber(), fullNumber(), formatHolding()
│
├── styles/
│   └── animations.css           # All @keyframes (checkboxPop, ripple, slideIn, etc.)
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js v18 or above
- npm v9 or above

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/VASANTH04032004/KoinX---Tax-Loss-Harvesting-Assignment.git

# 2. Move into the project directory
cd tax-loss-harvesting

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| Vite | Build tool & dev server |
| Tailwind CSS v3 | Utility-first styling |
| React Context API | Global state management |
| JavaScript (ES2022) | No TypeScript |

> No external UI component libraries used. All components are custom-built.

---

## 🔌 API Mocking

Both APIs are mocked as JavaScript modules using `Promise`-based delays — no backend or network required.

**Capital Gains API** (`src/api/capitalGainsApi.js`)
- Simulates an 800ms network delay
- Returns `stcg` (short-term) and `ltcg` (long-term) profits and losses

**Holdings API** (`src/api/holdingsApi.js`)
- Simulates a 1000ms network delay
- Returns an array of 25 crypto holdings with price, balance, and gain data

---

## 🧮 Business Logic

### Gains Calculation

```
Net Short-Term Gains  = stcg.profits − stcg.losses
Net Long-Term Gains   = ltcg.profits − ltcg.losses
Realised Capital Gains = Net STCG + Net LTCG
```

### After Harvesting Update (on holding selection)

For each selected holding:
- If `stcg.gain > 0` → add to `stcg.profits`
- If `stcg.gain < 0` → add `|stcg.gain|` to `stcg.losses`
- Same logic applies for `ltcg.gain`

### Savings Condition

The savings banner appears **only when**:
```
Pre-harvesting Realised Gains > After-harvesting Effective Gains
```

---

## 📋 Assumptions

1. **Currency** — All monetary values are displayed in Indian Rupees (₹) using `en-IN` locale formatting, as specified in the assignment.

2. **Number Abbreviation** — Values ≥ ₹10,00,000 are shown as `₹X.XXM`; values ≥ ₹1,000 as `₹X.XXK`; smaller values shown in full. Full value is always accessible via hover tooltip.

3. **Default Sort** — Holdings table defaults to descending order by absolute Short-Term gain (most impactful harvesting candidates first). Clicking the Short-Term column header toggles ascending/descending.

4. **Duplicate Coin Names** — Since the API returns multiple entries with the same `coin` ticker (e.g., two USDC entries), each holding is uniquely identified by its array index rather than by `coin` name.

5. **View All** — Table initially shows the first 5 rows. Clicking "View All" reveals all 25 holdings. This avoids overwhelming the user on first load.

6. **Zero-Value Rows** — Holdings with effectively zero gains (e.g., TITAN, FLAME, SPHERE with extremely small floating-point gains like `3.9e-15`) are still rendered in the table but sorted to the bottom.

7. **Logo Fallback** — If a coin logo URL fails to load (e.g., `DefaultCoin.svg` from KoinX S3), a coloured circle with the coin's ticker initials is shown instead.

8. **No Wash-Sale Rule Enforcement** — The tool shows estimated savings. It does not enforce the wash-sale rule or any jurisdiction-specific tax rules; users are advised to consult a CA.

9. **Mock API Only** — No real API calls are made. All data is hardcoded in the mock modules. The tool is a UI prototype and not connected to any live portfolio or tax system.

10. **FY 2024-25** — The capital gains data shown is assumed to be for Financial Year 2024-25 as referenced in the "How it works?" guide.

---

## 📱 Responsive Behaviour

| Screen | Layout |
|---|---|
| Desktop (>1024px) | Cards side-by-side, full table visible |
| Tablet (768–1024px) | Cards side-by-side (48% each), table scrolls if needed |
| Mobile (<768px) | Cards stack vertically, table scrolls horizontally |

---

## 🎨 Animations & Interactions

| Interaction | Effect |
|---|---|
| Checkbox click | Spring bounce (scale 1 → 0.85 → 1.1 → 1), blue/red ripple |
| Row click | Background fades to blue tint, left border appears |
| "Amount to Sell" | Fades + slides in from right on selection |
| After Harvesting values | Smooth count-up/down (400ms, ease-out cubic) |
| Value change in card | Brief white flash (600ms) |
| Savings banner | Slides in from below (300ms) on appearance |
| Disclaimer expand | Chevron rotates 180°, content slides open (300ms) |
| "How it works?" | Popover fades in with upward caret (150ms) |
| Hover on values | Tooltip appears after 200ms showing full number |
| Sort toggle | Rows re-order, ▲▼ indicator updates |

---

## 📄 License

This project was built as part of a frontend engineering assignment. Not for commercial use.
