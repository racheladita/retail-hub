/**
 * viewTabs.js
 * 
 * Custom Web Component: <view-tabs>
 * High-quality segmented tab control for switching dashboard views
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Inter', sans-serif;
            margin-bottom: 2rem;
        }
        .tabs-container {
            display: flex;
            background: rgba(15, 16, 26, 0.4);
            backdrop-filter: blur(8px);
            border-radius: 12px;
            padding: 4px;
            border: 1px solid rgba(168, 85, 247, 0.15);
            width: fit-content;
            margin-left: auto;
            margin-bottom: 2rem;
            position: relative;
        }
        .tab-btn {
            background: transparent;
            border: none;
            color: #71717a;
            padding: 0.7rem 1.6rem;
            border-radius: 8px;
            cursor: pointer;
            font-size: 0.85rem;
            font-weight: 700;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            gap: 0.6rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            position: relative;
            z-index: 2;
        }
        .tab-btn:hover {
            color: #fff;
        }
        
        /* Multi-accent active states */
        .tab-btn.active[data-view="card"] {
            color: #fff;
            background: linear-gradient(135deg, #e879f9, #a855f7); /* Fuchsia to Purple */
            box-shadow: 0 4px 15px rgba(232, 121, 249, 0.3);
        }
        .tab-btn.active[data-view="row"] {
            color: #fff;
            background: linear-gradient(135deg, #fbbf24, #f59e0b); /* Gold to Orange */
            box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
        }
        .tab-btn.active[data-view="list"] {
            color: #fff;
            background: linear-gradient(135deg, #2dd4bf, #0d9488); /* Teal to Cyan */
            box-shadow: 0 4px 15px rgba(45, 212, 191, 0.3);
        }
    </style>
    <div class="tabs-container">
        <button class="tab-btn active" data-view="card">
            <span>Cards</span>
        </button>
        <button class="tab-btn" data-view="row">
            <span>Table</span>
        </button>
        <button class="tab-btn" data-view="list">
            <span>List</span>
        </button>
    </div>
`;

class ViewTabs extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        let clone = template.content.cloneNode(true);
        this.root.append(clone);

        const container = this.root.querySelector('.tabs-container');
        container.addEventListener('click', (event) => {
            const btn = event.target.closest('.tab-btn');
            if (!btn) return;

            const view = btn.dataset.view;
            this.setActiveTab(view);

            // Dispatch event for external implementation
            this.dispatchEvent(new CustomEvent('view-changed', {
                detail: { view },
                bubbles: true,
                composed: true
            }));
        });
    }

    setActiveTab(view) {
        const buttons = this.root.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            if (btn.dataset.view === view) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    static get observedAttributes() {
        return ['active-view'];
    }

    attributeChangedCallback(name, oldVal, newVal) {
        if (name === 'active-view' && newVal) {
            this.setActiveTab(newVal);
        }
    }
}

window.customElements.define('view-tabs', ViewTabs);
