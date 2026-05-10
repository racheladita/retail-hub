/**
 * transactionCard.js
 * 
 * Custom Web Component: <transaction-card>
 * Displays a single transaction as an interactive, data-rich card
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Inter', 'Montserrat', sans-serif;
        }
        .card {
            background: linear-gradient(145deg, #0f101a, #05050a);
            color: #fff;
            padding: 1.75rem;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(168, 85, 247, 0.15);
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
            overflow: hidden;
            cursor: pointer;
        }
        .card:hover {
            transform: translateY(-10px);
            border-color: var(--accent-fuchsia, #e879f9);
            box-shadow: 0 20px 50px rgba(232, 121, 249, 0.15);
        }
        .card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 5px;
            height: 100%;
            background: linear-gradient(to bottom, #a855f7, #6b21a8);
            opacity: 0.9;
        }
        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .customer-badge {
            background: rgba(251, 191, 36, 0.1);
            color: var(--accent-gold, #fbbf24);
            padding: 0.3rem 0.8rem;
            border-radius: 30px;
            font-size: 0.75rem;
            font-weight: 800;
            border: 1px solid rgba(251, 191, 36, 0.2);
            text-transform: uppercase;
        }
        .date {
            font-size: 0.8rem;
            color: var(--accent-silver, #94a3b8);
            font-weight: 500;
        }
        .price-row {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            margin: 0.5rem 0;
        }
        .price {
            margin-bottom: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
        }
        .price .label {
            font-size: 0.65rem;
            font-weight: 800;
            color: var(--accent-silver, #94a3b8);
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .price .value {
            display: flex;
            align-items: baseline;
            gap: 2px;
        }
        .currency {
            color: var(--accent-fuchsia, #e879f9);
            font-weight: 800;
            font-size: 1.4rem;
        }
        #price {
            font-size: 2.2rem;
            font-weight: 900;
            color: #fff;
            letter-spacing: -1px;
            background: #fff;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .discount-badge {
            background: rgba(52, 211, 153, 0.1);
            color: var(--accent-emerald, #34d399);
            padding: 0.4rem 0.9rem;
            border-radius: 30px;
            font-size: 0.85rem;
            font-weight: 800;
            border: 1px solid rgba(52, 211, 153, 0.3);
            box-shadow: 0 0 15px rgba(52, 211, 153, 0.1);
        }
        .main-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            padding: 1.25rem;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .info-item {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
        }
        .label {
            font-size: 0.7rem;
            color: var(--accent-silver, #94a3b8);
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 0.8px;
        }
        .value {
            font-size: 0.95rem;
            font-weight: 600;
            color: #f1f5f9;
        }
        .more-btn {
            background: transparent;
            border: 1px solid rgba(148, 163, 184, 0.2);
            color: var(--accent-silver, #94a3b8);
            padding: 0.75rem;
            border-radius: 12px;
            cursor: pointer;
            font-size: 0.85rem;
            width: 100%;
            font-weight: 700;
            transition: all 0.3s;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.6rem;
        }
        .more-btn:hover {
            border-color: var(--accent-teal, #2dd4bf);
            color: #fff;
            background: rgba(45, 212, 191, 0.05);
        }
        .details-panel {
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .details-panel.show {
            max-height: 400px;
            opacity: 1;
            padding-top: 1rem;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 0.6rem 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .detail-row:last-child {
            border-bottom: none;
        }
        .total-glow {
            margin-top: 1rem;
            padding: 1rem;
            background: linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(232, 121, 249, 0.1));
            border-radius: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid rgba(168, 85, 247, 0.2);
        }
        .total-glow .highlight {
            font-size: 1.25rem;
            font-weight: 800;
            background: linear-gradient(135deg, #e879f9, #a855f7);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .white-text {
            color: #fff !important;
        }
    </style>
    <div class="card">
        <div class="card-header">
            <div class="customer-badge">Customer #<span id="customerID"></span></div>
            <div class="date" id="transactionDate"></div>
        </div>
        
        <div class="price-row">
            <div class="price">
                <span class="label">Item Price</span>
                <div class="value">
                    <span class="currency">$</span><span id="price"></span>
                </div>
            </div>
            <div class="discount-badge" id="discountRow">
                <span id="discount"></span>% OFF
            </div>
        </div>

        <div class="main-info">
            <div class="info-item">
                <span class="label">Payment</span>
                <span class="value" id="paymentMethod"></span>
            </div>
            <div class="info-item">
                <span class="label">Category</span>
                <span class="value" id="productCategory"></span>
            </div>
        </div>

        <button class="more-btn" id="detailsBtn">
            <span>Transaction Details</span>
            <span id="btnIcon">▼</span>
        </button>

        <div class="details-panel" id="moreInfo">
            <div class="detail-row">
                <span class="label">Product ID</span>
                <span class="value" id="productID"></span>
            </div>
            <div class="detail-row">
                <span class="label">Quantity</span>
                <span class="value" id="quantity"></span>
            </div>
            <div class="detail-row">
                <span class="label">Location</span>
                <span class="value" id="storeLocation"></span>
            </div>
            
            <div class="total-glow">
                <span class="label white-text">TOTAL PAID</span>
                <span class="highlight" id="totalAmount"></span>
            </div>
        </div>
    </div>
`;

class TransactionCard extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        let clone = template.content.cloneNode(true);
        this.root.append(clone);

        let detailsBtn = this.root.querySelector("#detailsBtn");
        detailsBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            let detailsDiv = this.root.querySelector('#moreInfo');
            let btnIcon = this.root.querySelector('#btnIcon');
            detailsDiv.classList.toggle('show');
            const isShown = detailsDiv.classList.contains('show');
            if (isShown) {
                detailsBtn.querySelector('span:first-child').textContent = 'Fewer details';
                btnIcon.textContent = '▲';
            } else {
                detailsBtn.querySelector('span:first-child').textContent = 'Transaction Details';
                btnIcon.textContent = '▼';
            }
        });
    }

    static get observedAttributes() {
        return [
            'customerid', 'price', 'paymentmethod', 'totalamount',
            'productid', 'quantity', 'transactiondate', 'storelocation', 
            'productcategory', 'discount'
        ];
    }

    attributeChangedCallback(attrName, oldValue, newValue) {
        if (!newValue) return;
        attrName = attrName.toLowerCase();
        let element;

        switch (attrName) {
            case 'customerid':
                element = this.root.querySelector('#customerID');
                if (element) element.textContent = newValue;
                break;
            case 'price':
                element = this.root.querySelector('#price');
                if (element) element.textContent = parseFloat(newValue).toFixed(2);
                break;
            case 'paymentmethod':
                element = this.root.querySelector('#paymentMethod');
                if (element) element.textContent = newValue;
                break;
            case 'totalamount':
                element = this.root.querySelector('#totalAmount');
                if (element) element.textContent = `$${parseFloat(newValue).toFixed(2)}`;
                break;
            case 'productid':
                element = this.root.querySelector('#productID');
                if (element) element.textContent = newValue;
                break;
            case 'quantity':
                element = this.root.querySelector('#quantity');
                if (element) element.textContent = newValue;
                break;
            case 'transactiondate':
                element = this.root.querySelector('#transactionDate');
                if (element) element.textContent = newValue;
                break;
            case 'storelocation':
                element = this.root.querySelector('#storeLocation');
                if (element) element.textContent = newValue;
                break;
            case 'productcategory':
                element = this.root.querySelector('#productCategory');
                if (element) element.textContent = newValue;
                break;
            case 'discount':
                element = this.root.querySelector('#discount');
                if (element) {
                    const discount = parseFloat(newValue);
                    element.textContent = discount.toFixed(2);
                    // Hide if no discount
                    const discountRow = this.root.querySelector('#discountRow');
                    if (discount > 0) {
                        discountRow.style.display = 'flex';
                    } else {
                        discountRow.style.display = 'none';
                    }
                }
                break;
        }
    }
}

window.customElements.define('transaction-card', TransactionCard);
