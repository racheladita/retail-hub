import { getPaymentMethods, getTransactionsByPayment } from './fetchInfo.js';
import './components/navbar.js';
import './components/filterSelect.js';
import './components/transactionCard.js';
import './components/transactionListItem.js';
import './components/viewTabs.js';
import './components/transactionTable.js';
import './components/summaryStats.js';

const filter = document.getElementById('payment-filter');
const title = document.getElementById('table-title');

let activeView = 'row';
let currentData = [];
let currentText = '';
let currentFilterValue = 'all';

async function init() {
    try {
        const methods = await getPaymentMethods();
        filter.clearOptions();
        methods.forEach(([name, slug]) => {
            filter.addOption(name, slug);
        });

        const section = document.querySelector('.data-section');
        if (section && !document.querySelector('view-tabs')) {
            const tabs = document.createElement('view-tabs');
            tabs.setAttribute('active-view', activeView);
            
            // Align with Title inside filter-header-line
            const headerLine = document.querySelector('.filter-header-line');
            if (headerLine) {
                headerLine.appendChild(tabs);
            } else {
                section.insertAdjacentElement('afterbegin', tabs);
            }
            
            tabs.addEventListener('view-changed', (event) => {
                activeView = event.detail.view;
                renderData();
            });
        }

        // Trigger initial render to show empty table state
        renderData();
    } catch (error) {
        console.error("Error initializing", error);
    }
}

document.addEventListener('filter-selected', async (event) => {
    const { value, text, type } = event.detail;
    if (type !== 'paymentMethod') return;

    currentText = text;
    currentFilterValue = value || 'all';

    if (!value) {
        title.textContent = "Select a Payment Method";
        currentData = [];
        
        const stats = document.getElementById('context-stats');
        if (stats) {
            if (typeof stats.setData === 'function') {
                stats.setData([]);
            }
        }

        renderData();
        return;
    }

    try {
        let data = await getTransactionsByPayment(value);
        
        if (data && data.length > 0) {
            // Sort by totalAmount DESC, take Top 5
            data = data.sort((a, b) => (parseFloat(b.totalAmount) || 0) - (parseFloat(a.totalAmount) || 0)).slice(0, 5);
        }
        
        // Update Contextual Stats with ONLY the Top 5 matches shown in the table
        const stats = document.getElementById('context-stats');
        if (stats) {
            if (typeof stats.setData === 'function') {
                stats.setData(data);
            }
            // Transform "Top Payment" into "Selected Payment" for this view
            if (typeof stats.setCardLabel === 'function') {
                stats.setCardLabel('payment', 'Selected Payment');
            }
            if (typeof stats.setCardValue === 'function') {
                stats.setCardValue('payment', text);
            }
        }

        currentData = data || [];
        renderData();
    } catch (error) {
        console.error("Error loading data", error);
        title.textContent = "Error loading data";
    }
});

function renderData() {
    const tablePlaceholder = document.getElementById('transaction-table-placeholder');
    let displayArea = document.getElementById('dynamic-view-container');
    
    if (!displayArea) {
        displayArea = document.createElement('div');
        displayArea.id = 'dynamic-view-container';
        tablePlaceholder.parentNode.appendChild(displayArea);
    }

    displayArea.innerHTML = '';

    if (activeView === 'row') {
        tablePlaceholder.style.display = 'block';
        displayArea.style.display = 'none';

        let tableComponent = tablePlaceholder.querySelector('transaction-table');
        if (!tableComponent) {
            tableComponent = document.createElement('transaction-table');
            tablePlaceholder.appendChild(tableComponent);
        }
        tableComponent.setData(currentData);
    } else {
        tablePlaceholder.style.display = 'none';
        displayArea.style.display = 'block';

        if (!currentData || currentData.length === 0) {
            displayArea.innerHTML = '<p class="message-empty">No transactions matches this criteria.</p>';
            return;
        }

        const listContainer = document.createElement('div');
        displayArea.appendChild(listContainer);

        if (activeView === 'card') {
            listContainer.classList.add('transaction-grid');
            currentData.forEach(t => {
                const el = document.createElement('transaction-card');
                el.setAttribute('customerid', t.customerID);
                el.setAttribute('price', t.price);
                el.setAttribute('paymentmethod', t.paymentMethod);
                el.setAttribute('totalamount', t.totalAmount);
                el.setAttribute('productid', t.productID);
                el.setAttribute('quantity', t.quantity);
                el.setAttribute('transactiondate', t.transactionDate);
                el.setAttribute('storelocation', t.storeLocation);
                el.setAttribute('productcategory', t.productCategory);
                el.setAttribute('discount', t.discountAppliedInPercentage);
                listContainer.appendChild(el);
            });
        } else if (activeView === 'list') {
            listContainer.classList.add('transaction-list-compact');
            currentData.forEach(t => {
                const el = document.createElement('transaction-list-item');
                el.setAttribute('customerid', t.customerID);
                el.setAttribute('totalamount', t.totalAmount);
                el.setAttribute('paymentmethod', t.paymentMethod);
                el.setAttribute('productcategory', t.productCategory);
                el.setAttribute('transactiondate', t.transactionDate);
                listContainer.appendChild(el);
            });
        }
    }
}

init();
