/**
 * transactionListItem.js
 * 
 * Custom Web Component: <transaction-list-item>
 * A compact, list-based view for transactions (4th component)
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Inter', sans-serif;
        }
        .item {
            background: var(--surface-dark, #0f101a);
            border: 1px solid rgba(168, 85, 247, 0.1);
            padding: 1rem 1.5rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            transition: all 0.2s ease;
            cursor: default;
        }
        .item:hover {
            border-color: #a855f7;
            background: rgba(168, 85, 247, 0.05);
            transform: translateX(4px);
        }
        .left {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        .customer-badge {
            min-width: 80px;
            padding: 0.4rem 0.8rem;
            background: linear-gradient(135deg, var(--accent-gold, #fbbf24), #f59e0b);
            border-radius: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 0.85rem;
            color: #000;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        }
        .main-text {
            display: flex;
            flex-direction: column;
        }
        .category {
            font-size: 0.75rem;
            color: #a1a1aa;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-weight: 700;
        }
        .date {
            font-size: 0.85rem;
            color: #fff;
            font-weight: 500;
        }
        .right {
            text-align: right;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
        }
        .amount {
            color: #fff;
            font-weight: 800;
            font-size: 1.1rem;
        }
        .method {
            font-size: 0.7rem;
            color: #a855f7;
            font-weight: 700;
            text-transform: uppercase;
        }
    </style>
    <div class="item">
        <div class="left">
            <div class="customer-badge" id="badge"></div>
            <div class="main-text">
                <span class="category" id="productCategory"></span>
                <span class="date" id="transactionDate"></span>
            </div>
        </div>
        <div class="right">
            <div class="amount" id="totalAmount"></div>
            <div class="method" id="paymentMethod"></div>
        </div>
    </div>
`;

class TransactionListItem extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        let clone = template.content.cloneNode(true);
        this.root.append(clone);
    }

    static get observedAttributes() {
        return ['customerid', 'totalamount', 'paymentmethod', 'productcategory', 'transactiondate'];
    }

    attributeChangedCallback(attrName, oldValue, newValue) {
        if (!newValue) return;
        attrName = attrName.toLowerCase();
        let element;

        switch (attrName) {
            case 'customerid':
                element = this.root.querySelector('#badge');
                if (element) {
                    element.textContent = `#${newValue}`;
                }
                break;
            case 'totalamount':
                element = this.root.querySelector('#totalAmount');
                if (element) {
                    element.textContent = `$${parseFloat(newValue).toFixed(2)}`;
                }
                break;
            case 'paymentmethod':
                element = this.root.querySelector('#paymentMethod');
                if (element) {
                    element.textContent = newValue;
                }
                break;
            case 'productcategory':
                element = this.root.querySelector('#productCategory');
                if (element) {
                    element.textContent = newValue;
                }
                break;
            case 'transactiondate':
                element = this.root.querySelector('#transactionDate');
                if (element) {
                    element.textContent = newValue;
                }
                break;
        }
    }
}

window.customElements.define('transaction-list-item', TransactionListItem);
