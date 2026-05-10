/**
 * navbar.js
 * 
 * Custom Web Component: <app-navbar>
 * High-quality navigation bar for the dashboard
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            position: sticky;
            top: 0;
            z-index: 1000;
            font-family: 'Inter', sans-serif;
        }
        .nav {
            background: rgba(15, 16, 26, 0.85);
            backdrop-filter: blur(16px);
            border-bottom: 1px solid rgba(168, 85, 247, 0.2);
            padding: 0 3rem;
            height: 75px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }
        .logo {
            font-family: 'Montserrat', sans-serif;
            font-weight: 800;
            font-size: 1.5rem;
            background: linear-gradient(135deg, #fbbf24, #f59e0b); /* Gold gradient */
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-decoration: none;
            letter-spacing: -1px;
            transition: transform 0.3s;
            filter: drop-shadow(0 0 5px rgba(251, 191, 36, 0.3));
        }
        .logo:hover {
            transform: scale(1.05);
            filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.5));
        }
        .links {
            display: flex;
            gap: 2.5rem;
        }
        .link {
            color: #a1a1aa;
            text-decoration: none;
            font-size: 0.95rem;
            font-weight: 600;
            transition: all 0.3s;
            position: relative;
            padding: 0.5rem 0;
        }
        .link:hover {
            color: #fff;
        }
        .link.active {
            color: #2dd4bf; /* Teal Active */
        }
        .link.active::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 100%;
            height: 3px;
            background: #2dd4bf; /* Teal Underline */
            border-radius: 4px;
            box-shadow: 0 0 15px rgba(45, 212, 191, 0.6);
        }
    </style>
    <nav class="nav">
        <a href="index.html" class="logo">RETAIL HUB</a>
        <div class="links">
            <a href="index.html" class="link" id="nav-home">Dashboard</a>
            <a href="retailData.html" class="link" id="nav-retail">Retail Transactions</a>
            <a href="paymentInfo.html" class="link" id="nav-payment">Payment Methods</a>
        </div>
    </nav>
`;

class AppNavbar extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        let clone = template.content.cloneNode(true);
        this.root.append(clone);
    }

    connectedCallback() {
        // Fix for showing active state correctly
        const path = window.location.pathname;
        if (path.includes('retailData.html')) {
            this.root.getElementById('nav-retail').classList.add('active');
        } else if (path.includes('paymentInfo.html')) {
            this.root.getElementById('nav-payment').classList.add('active');
        } else if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
            const homeLink = this.root.getElementById('nav-home');
            if (homeLink) homeLink.classList.add('active');
        }
    }
}

window.customElements.define('app-navbar', AppNavbar);
