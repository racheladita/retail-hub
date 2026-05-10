/**
 * filterSelect.js
 * 
 * Custom Web Component: <filter-select>
 */

const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: inline-block;
            font-family: 'Montserrat', sans-serif;
        }
        .filter-container {
            position: relative;
        }
        label {
            display: block;
            font-size: 0.85rem;
            color: #b3b3b3;
            margin-bottom: 0.5rem;
        }
        select {
            appearance: none;
            background-color: #1a1b2e; /* Deep Galaxy Indigo */
            border: 1px solid rgba(168, 85, 247, 0.3); /* Subtle Purple Border */
            color: white;
            padding: 0.75rem 2.5rem 0.75rem 1rem;
            border-radius: 8px;
            font-size: 1rem;
            cursor: pointer;
            min-width: 200px;
            width: 100%;
            outline: none;
            transition: border-color 0.3s, box-shadow 0.3s;
        }
        select:hover {
            border-color: #666;
        }
        select:focus {
            border-color: #a855f7;
            box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.25);
        }
        .select-wrapper {
            position: relative;
        }
        .select-wrapper::after {
            content: '▼';
            font-size: 0.8rem;
            color: #b3b3b3;
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            pointer-events: none;
        }
    </style>
    <div class="filter-container">
        <label id="filter-label">Filter</label>
        <div class="select-wrapper">
            <select id="filter-dropdown">
                <option value="">Select an option...</option>
            </select>
        </div>
    </div>
`;

class FilterSelect extends HTMLElement {
    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        let clone = template.content.cloneNode(true);
        this.root.append(clone);

        this.root.querySelector('select').addEventListener('change', (event) => {
            const select = event.target;
            const selectedOption = select.options[select.selectedIndex];
            this.dispatchEvent(new CustomEvent('filter-selected', {
                detail: { 
                    value: select.value, 
                    text: selectedOption.text,
                    type: this.getAttribute('type') 
                },
                bubbles: true,
                composed: true
            }));
        });
    }

    static get observedAttributes() {
        return ['label'];
    }

    attributeChangedCallback(attrName, oldValue, newValue) {
        if (attrName === 'label') {
            const labelEl = this.root.querySelector('#filter-label');
            if (labelEl) {
                labelEl.textContent = newValue;
            }
        }
    }

    // Public method to add an option manually (matches teacher's style of script-driven UI)
    addOption(name, slug) {
        const select = this.root.querySelector('select');
        const option = document.createElement('option');
        option.value = slug;
        option.textContent = name;
        select.appendChild(option);
    }

    clearOptions() {
        const select = this.root.querySelector('select');
        while (select.options.length > 1) {
            select.remove(1);
        }
    }

    reset() {
        const select = this.root.querySelector('select');
        if (select) select.value = "";
    }
}

window.customElements.define('filter-select', FilterSelect);
