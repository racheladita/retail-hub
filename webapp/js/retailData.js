import { getRetailData } from './fetchInfo.js';
import './components/navbar.js';
import './components/transactionCard.js';
import './components/transactionListItem.js';
import './components/viewTabs.js';
import './components/transactionTable.js';
import './components/summaryStats.js';

let activeView = 'card'; // Default view
let currentData = [];

/**
 * Loads transaction data from the server and displays it
 */
async function loadData() {
    try {
        let data = await getRetailData();
        
        // Sort by customerID ascending, take first 5
        if (data && data.length > 0) {
            data = data
                .sort((a, b) => String(a.customerID).localeCompare(String(b.customerID)))
                .slice(0, 5);
        }
        
        const section = document.querySelector('.data-section');
        if (section && !document.querySelector('view-tabs')) {
            const tabs = document.createElement('view-tabs');
            tabs.setAttribute('active-view', activeView);
            section.insertAdjacentElement('afterbegin', tabs);
            
            tabs.addEventListener('view-changed', (event) => {
                activeView = event.detail.view;
                renderData();
            });
        }

        currentData = data;
        renderData();
    } catch (event) {
        console.error("Error loading data", event);
        const section = document.querySelector('.data-section');
        if (section) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'message-error';
            errorMsg.textContent = 'Failed to load transaction data. Please ensure the server is running.';
            section.appendChild(errorMsg);
        }
    }
}

/**
 * Renders data based on the active view
 */
function renderData() {
    const container = document.getElementById('transaction-list');
    if (!container) return;
    container.innerHTML = '';
    
    // Clear display classes
    container.className = '';

    if (!currentData || currentData.length === 0) {
        container.innerHTML = '<p class="message-empty">No transactions available.</p>';
        return;
    }

    if (activeView === 'card') {
        container.classList.add('transaction-grid');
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
            container.appendChild(el);
        });
    } else if (activeView === 'row') {
        const table = document.createElement('transaction-table');
        container.appendChild(table);
        table.setData(currentData);
    } else if (activeView === 'list') {
        container.classList.add('transaction-list-compact');
        currentData.forEach(t => {
            const el = document.createElement('transaction-list-item');
            el.setAttribute('customerid', t.customerID);
            el.setAttribute('totalamount', t.totalAmount);
            el.setAttribute('paymentmethod', t.paymentMethod);
            el.setAttribute('productcategory', t.productCategory);
            el.setAttribute('transactiondate', t.transactionDate);
            container.appendChild(el);
        });
    }
}

// Initial load
loadData();
