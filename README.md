# Retail Analytics Engine

[![Node.js](https://img.shields.io/badge/Node.js-16+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Web Components](https://img.shields.io/badge/Web_Components-Custom_Elements-FF6F00?logo=webcomponents.org&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Web_components)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

A full-stack retail data analytics platform designed to ingest, parse, and visualize large-scale transaction datasets. The project features a decoupled architecture with a streaming backend server powering two independent consumer interfaces, an interactive **Web Dashboard** and a modular **Command Line Interface (CLI)**.

## 🏗️ System Architecture

```mermaid
graph LR
    subgraph Data Layer
        CSV[(Retail CSV — 13MB)]
    end
    subgraph "Backend Server — Express.js"
        STR[Stream Parser]
        MAP[In-Memory Index]
        API[REST API]
    end
    subgraph Web Dashboard
        WC[Web Components]
        FETCH[Fetch API]
    end
    subgraph CLI Client
        CLI[Node.js CLI]
    end

    CSV -->|Read Stream| STR
    STR -->|Pre-process| MAP
    MAP --> API
    API -->|JSON| FETCH
    FETCH --> WC
    API -->|JSON| CLI
```

## 🚀 Technical Highlights

### 🚄 Stream-Based Data Ingestion

The backend implements **Node.js File Streams** and pipe-based parsing to process a 13MB CSV dataset. This approach ensures a constant memory footprint, preventing heap overflows regardless of input file size.

### ⚡ Performance Optimization

- **Startup Indexing**: Data is pre-sorted and mapped into specialized JavaScript `Map` objects during server initialization, enabling `O(1)` average time complexity for all API lookups.
- **Slugification Engine**: A custom regex-based normalization utility transforms raw categorical data into clean, URL-safe parameters.

### 🧩 Web Component Architecture

The web dashboard is built entirely with **native Web Components** (Custom Elements + Shadow DOM), demonstrating a framework-free, standards-based approach to building reusable UI:

- `<transaction-card>` — Rich card layout with gradient accents and discount indicators.
- `<transaction-table>` — Sortable tabular view with formatted currency columns.
- `<transaction-list-item>` — Compact list view for high-density data scanning.
- `<summary-stats>` — Contextual KPI cards with dynamic data binding.
- `<filter-select>` — Custom dropdown emitting typed events for cross-component communication.
- `<view-tabs>` — Multi-view switcher (Card / Table / List) with active state management.
- `<app-navbar>` — Responsive navigation with active page highlighting.

### 📡 Decoupled RESTful Design

The system enforces a strict separation of concerns, allowing the backend to serve multiple independent consumers without modification:

- **Server**: Manages data persistence, normalization, and aggregation logic.
- **Web Dashboard**: A browser-based SPA consuming the same API through the Fetch API.
- **CLI Client**: A terminal-based consumer utilizing `async/await` patterns and `readline-sync` for interactive input.

## 📊 Core Functionalities

- **Multi-View Data Rendering**: Toggle between Card, Table, and List views for transaction data exploration.
- **Contextual Statistics**: Dynamic KPI cards displaying record counts, total revenue, top payment methods, and average transaction values.
- **Segment Filtering**: Real-time filtering by payment methods with instant statistical recalculation.
- **Trend Analysis**: Aggregates total transaction amounts by product category across the full dataset.
- **Key Metric Tracking**: Identifies highest-grossing categories and top transactions within specific segments.

## 🛠️ Tech Stack

| Layer       | Technology                     | Purpose                               |
| :---------- | :----------------------------- | :------------------------------------ |
| **Runtime** | Node.js                        | Server-side JavaScript execution      |
| **Server**  | Express.js                     | RESTful API framework                 |
| **Data**    | `csv-parse`                    | Stream-based CSV parsing              |
| **Web UI**  | Vanilla JS + Web Components    | Framework-free component architecture |
| **Styling** | CSS Custom Properties          | Theming via design tokens (dark mode) |
| **CLI**     | `readline-sync` + `node-fetch` | Interactive terminal interface        |

## 📂 Repository Structure

```
retail-hub/
├── client/                  # CLI Application
│   ├── app.js               # Interactive terminal client
│   └── package.json
├── webapp/                  # Web Dashboard (SPA)
│   ├── index.html           # Landing page with navigation cards
│   ├── retailData.html      # Transaction data explorer
│   ├── paymentInfo.html     # Payment method filter view
│   ├── css/
│   │   └── style.css        # Global design system
│   └── js/
│       ├── fetchInfo.js     # API service layer
│       ├── retailData.js    # Transaction page controller
│       ├── filterPayment.js # Filter page controller
│       └── components/      # Web Component library
│           ├── filterSelect.js
│           ├── navbar.js
│           ├── summaryStats.js
│           ├── transactionCard.js
│           ├── transactionListItem.js
│           ├── transactionTable.js
│           └── viewTabs.js
├── server/                  # Backend API
│   ├── data/
│   │   └── retailTransaction.csv
│   ├── package.json
│   └── server.js            # Express server with stream parsing
├── .gitignore
└── README.md
```

## ⚙️ Setup & Installation

### 1. Backend Server

```bash
cd server
npm install
node server.js
```

The API will be available at `http://localhost:8081`.

### 2. Web Dashboard

Open `webapp/index.html` directly in a browser, or serve it via any static file server while the backend is running.

### 3. CLI Client

```bash
cd client
npm install
node app.js
```

## 📡 API Reference

| Endpoint                   | Method | Description                                           |
| :------------------------- | :----- | :---------------------------------------------------- |
| `/retailData5`             | `GET`  | Returns the first 5 records in the dataset.           |
| `/paymentMethod`           | `GET`  | Lists all unique payment methods available.           |
| `/byPaymentMethod/:slug`   | `GET`  | Returns transactions filtered by payment method slug. |
| `/productCategory`         | `GET`  | Lists all unique product categories.                  |
| `/byProductCategory/:slug` | `GET`  | Returns transactions filtered by category slug.       |

---

_Developed by Adita Putri Puspaningrum._
