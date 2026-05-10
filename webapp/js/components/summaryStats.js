/**
 * summaryStats.js
 * 
 * Custom Web Component: <summary-stats>
 * Displays high-level retail metrics with a premium galaxy aesthetic
 */

import { getRetailData, getPaymentMethods, getTransactionsByPayment } from '../fetchInfo.js';

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            margin-bottom: 3rem;
            font-family: 'Inter', sans-serif;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
            margin-bottom: 2rem;
        }
        .stat-card {
            background: rgba(15, 16, 26, 0.5);
            backdrop-filter: blur(10px);
            padding: 2rem;
            border-radius: 20px;
            border: 1px solid rgba(148, 163, 184, 0.1);
            text-align: center;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        .stat-card:hover {
            border-color: rgba(168, 85, 247, 0.3);
            transform: translateY(-5px);
            background: rgba(15, 16, 26, 0.7);
        }
        .stat-card::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
        }
        .stat-card[data-type="volume"]::after { background: var(--accent-teal, #2dd4bf); }
        .stat-card[data-type="revenue"]::after { background: var(--accent-gold, #fbbf24); }
        .stat-card[data-type="category"]::after { background: var(--accent-fuchsia, #e879f9); }
        .stat-card[data-type="payment"]::after { background: var(--accent-emerald, #34d399); }

        .label {
            display: block;
            font-size: 0.75rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-weight: 800;
            margin-bottom: 0.5rem;
        }
        .value {
            font-size: 1.8rem;
            font-weight: 800;
            color: #fff;
            margin: 0;
            font-family: 'Montserrat', sans-serif;
            letter-spacing: -0.5px;
        }
        .sub-value {
            font-size: 0.7rem;
            color: #a855f7;
            font-weight: 600;
            margin-top: 0.25rem;
        }

        @media (max-width: 1200px) {
            .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
            .stats-grid { grid-template-columns: 1fr; }
        }
    </style>
    <div class="stats-grid">
        <div class="stat-card" data-type="revenue">
            <span class="label">Total Revenue</span>
            <p class="value" id="total-revenue">$0</p>
            <p class="sub-value">Total Cash Flow</p>
        </div>
        <div class="stat-card" data-type="volume">
            <span class="label">Transaction Count</span>
            <p class="value" id="total-records">0</p>
            <p class="sub-value">Number of Transactions</p>
        </div>
        <div class="stat-card" data-type="category">
            <span class="label">Top Category</span>
            <p class="value" id="top-category">-</p>
            <p class="sub-value">Market Leader</p>
        </div>
        <div class="stat-card" data-type="payment">
            <span class="label">Top Payment</span>
            <p class="value" id="top-payment">-</p>
            <p class="sub-value">Favorite Payment</p>
        </div>
    </div>
`;

class SummaryStats extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        this.root.append(template.content.cloneNode(true));
    }

    async connectedCallback() {
        try {
            // Check if we are on the Home Page (index.html or root)
            const path = window.location.pathname;
            if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
                const methods = await getPaymentMethods();
                
                // Harvest all data from payment categories to get a "Global" view
                const allResults = await Promise.all(
                    methods.map((m) => getTransactionsByPayment(m[1]))
                );
                
                const globalData = allResults.flat();
                this.setData(globalData);
            } else {
                this.setData([]);
            }
        } catch (event) {
            console.error("Stats Error:", event);
        }
    }

    /**
     * Updates stats based on a provided dataset
     * @param {Array} data - Transaction array
     */
    setData(data) {
        if (!data || data.length === 0) {
            this.root.getElementById('total-records').textContent = '0';
            this.root.getElementById('total-revenue').textContent = '$0';
            this.root.getElementById('top-category').textContent = '-';
            this.root.getElementById('top-payment').textContent = '-';
            return;
        }

        const total = data.length;
        const revenue = data.reduce((acc, curr) => acc + (parseFloat(curr.totalAmount) || 0), 0);
        
        // Calculate Rankings
        const categories = {};
        const payments = {};
        
        data.forEach(t => {
            if (t.productCategory) {
                categories[t.productCategory] = (categories[t.productCategory] || 0) + 1;
            }
            if (t.paymentMethod) {
                payments[t.paymentMethod] = (payments[t.paymentMethod] || 0) + 1;
            }
        });
        
        // Sort Categories
        const sortedCats = Object.entries(categories).sort((a,b) => b[1] - a[1]);
        let topCat = '-';
        if (sortedCats.length > 0) {
            topCat = sortedCats[0][0];
        }

        // Sort Payments
        const sortedPays = Object.entries(payments).sort((a,b) => b[1] - a[1]);
        let topPay = '-';
        if (sortedPays.length > 0) {
            topPay = sortedPays[0][0];
        }

        let revenueText;
        if (revenue >= 1000) {
            revenueText = `$${(revenue / 1000).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}k`;
        } else {
            revenueText = `$${revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }

        this.root.getElementById('total-records').textContent = total.toLocaleString();
        this.root.getElementById('total-revenue').textContent = revenueText;
        this.root.getElementById('top-category').textContent = topCat;
        this.root.getElementById('top-payment').textContent = topPay;
    }

    /**
     * Updates the sub-value text for a specific card
     * @param {string} type - 'volume', 'revenue', or 'category'
     * @param {string} text - New sub-label text
     */
    setSubLabel(type, text) {
        const card = this.root.querySelector(`.stat-card[data-type="${type}"]`);
        if (card) {
            const sub = card.querySelector('.sub-value');
            if (sub) {
                sub.textContent = text;
            }
        }
    }

    /**
     * Updates the main label for a specific card
     * @param {string} type - 'volume', 'revenue', or 'category'
     * @param {string} text - New label text
     */
    setCardLabel(type, text) {
        const card = this.root.querySelector(`.stat-card[data-type="${type}"]`);
        if (card) {
            const lbl = card.querySelector('.label');
            if (lbl) {
                lbl.textContent = text;
            }
        }
    }

    /**
     * Updates the main value for a specific card manually
     * @param {string} type - 'volume', 'revenue', or 'category'
     * @param {string} text - New value text
     */
    setCardValue(type, text) {
        const card = this.root.querySelector(`.stat-card[data-type="${type}"]`);
        if (card) {
            const val = card.querySelector('.value');
            if (val) {
                val.textContent = text;
            }
        }
    }
}

window.customElements.define('summary-stats', SummaryStats);
