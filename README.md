# Retail Analytics Engine

[![Node.js](https://img.shields.io/badge/Node.js-16+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A retail data processing system designed to ingest, parse, and analyze large-scale transaction datasets. The project features a decoupled architecture with a streaming backend server and a modular Command Line Interface (CLI) for data interrogation.

## 🏗️ System Architecture

```mermaid
graph LR
    subgraph Data Layer
        CSV[(Retail CSV Data)]
    end
    subgraph Backend Server
        STR[Stream Parser]
        MAP[Memory-Optimized Mapping]
        API[Express REST API]
    end
    subgraph Client Application
        CLI[Node.js CLI]
    end

    CSV -->|Read Stream| STR
    STR -->|Pre-process| MAP
    MAP --> API
    API -->|JSON Over HTTP| CLI
```

## 🚀 Technical Highlights

### 🚄 High-Efficiency Data Ingestion

The backend implements **Node.js File Streams** and pipe-based parsing to handle multi-megabyte CSV datasets. This approach ensures a constant memory footprint, preventing heap overflows regardless of the input file size.

### ⚡ Performance Optimization

- **Startup Indexing**: Data is pre-sorted and mapped into specialized JavaScript `Map` objects during initialization, enabling `O(1)` average time complexity for API lookups.
- **Slugification Engine**: Implements a custom regex-based normalization utility to transform raw categorical data into SEO-friendly, clean URL parameters.

### 📡 Decoupled RESTful Design

The system provides a clear separation of concerns:

- **Server**: Manages data persistence, normalization, and aggregation logic.
- **Client**: A robust CLI consumer utilizing `async/await` patterns for non-blocking network requests and `readline-sync` for interactive user input.

## 📊 Core Functionalities

- **Trend Analysis**: Aggregates total transaction amounts by product category.
- **Categorical Filtering**: Instant filtering by payment methods and product types using cached indices.
- **Top-Tier Performance Tracking**: Identifies highest-grossing categories and top transactions within specific segments.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Server Framework**: Express.js
- **Data Handling**: `csv-parse` with Stream API
- **Networking**: `node-fetch` (Asynchronous HTTP Client)
- **UI**: CLI with `readline-sync`

## ⚙️ Setup & Installation

### 1. Backend Server

```bash
cd server
npm install
node server.js
```

The server will be available at `http://localhost:8081`.

### 2. Client Application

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
