/**
 * transactionTable.js
 * 
 * Custom Web Component: <transaction-table>
 * Centralized logic for transaction tables across the dashboard
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            width: 100%;
            overflow-x: auto;
        }
        table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            border: 1px solid rgba(148, 163, 184, 0.15);
            border-radius: 16px;
            overflow: hidden;
            background: rgba(15, 16, 26, 0.5);
        }
        th {
            background: rgba(255, 255, 255, 0.03);
            color: #94a3b8;
            font-weight: 800;
            text-transform: uppercase;
            font-size: 0.75rem;
            letter-spacing: 1.5px;
            padding: 1.8rem 1.5rem;
            text-align: left;
            border-bottom: 2px solid rgba(148, 163, 184, 0.15);
        }
        th.amount-col {
            text-align: right;
        }
        td {
            padding: 1.25rem 1.5rem;
            border-bottom: 1px solid rgba(148, 163, 184, 0.08);
            color: #cbd5e1;
            font-size: 0.95rem;
            font-weight: 500;
        }
        tr:last-child td {
            border-bottom: none;
        }
        tr:hover {
            background: rgba(255, 255, 255, 0.02);
        }
        .empty-state {
            text-align: center;
            color: #94a3b8;
            padding: 7rem 2rem;
            font-style: italic;
            font-weight: 600;
            font-size: 1.1rem;
            border: none;
            background: transparent;
        }
        .highlight-text {
            color: #fff;
            font-weight: 700;
        }
        .amount-text {
            color: var(--accent-fuchsia, #e879f9);
            font-weight: 800;
            text-align: right;
        }
        .method-badge {
            font-size: 0.75rem;
            font-weight: 800;
            text-transform: uppercase;
            color: var(--accent-teal, #2dd4bf);
            letter-spacing: 0.5px;
        }
    </style>
    <table>
        <thead>
            <tr>
                <th>No.</th>
                <th>Customer ID</th>
                <th>Price</th>
                <th id="payment-header">Payment</th>
                <th class="amount-col">Total Amount</th>
            </tr>
        </thead>
        <tbody id="table-body"></tbody>
    </table>
`;

class TransactionTable extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        this.root.append(template.content.cloneNode(true));
        this.tbody = this.root.getElementById('table-body');
    }

    /**
     * Replaces current table data with new transaction objects
     * @param {Array} data - Array of transaction objects
     */
    setData(data) {
        this.tbody.innerHTML = '';
        if (!data || data.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="5" class="empty-state">No transactions to display.</td>`;
            this.tbody.appendChild(row);
            return;
        }

        data.forEach((t, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${i + 1}</td>
                <td class="highlight-text">#${t.customerID}</td>
                <td>$${parseFloat(t.price).toFixed(2)}</td>
                <td><span class="method-badge">${t.paymentMethod}</span></td>
                <td class="amount-text">$${parseFloat(t.totalAmount).toFixed(2)}</td>
            `;
            this.tbody.appendChild(tr);
        });
    }

    /**
     * Updates header labels dynamically if needed
     * @param {string} paymentLabel - Custom label for the payment column
     */
    setPaymentLabel(paymentLabel) {
        const header = this.root.getElementById('payment-header');
        if (header) {
            header.textContent = paymentLabel;
        }
    }
}

window.customElements.define('transaction-table', TransactionTable);
