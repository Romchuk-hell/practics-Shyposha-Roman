class ShoppingComponent extends HTMLElement {
    private root: ShadowRoot;

    constructor() {
        super();
        this.root = this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.attachEvents();
    }

    private render() {
        this.root.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    padding-top: 50px;
                    background: #f2f4f7;
                    min-height: 100vh;
                    font-family: 'Segoe UI', Roboto, Arial, sans-serif;
                }

                .card {
                    width: 420px;
                    background: #fff;
                    padding: 25px;
                    border-radius: 14px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.08);
                }

                h3 {
                    margin-bottom: 15px;
                    font-size: 24px;
                    font-weight: 600;
                }

                input {
                    width: 100%;
                    padding: 12px;
                    border-radius: 10px;
                    border: 1px solid #ccc;
                    margin-bottom: 12px;
                }

                button {
                    width: 100%;
                    padding: 12px;
                    border: none;
                    border-radius: 10px;
                    background: #4CAF50;
                    color: #fff;
                    font-size: 16px;
                    cursor: pointer;
                }

                .list {
                    margin-top: 20px;
                }

                .item {
                    font-size: 16px;
                    padding: 6px 0;
                    border-bottom: 1px solid #e5e5e5;
                }

                .result {
                    margin-top: 20px;
                    font-size: 18px;
                    font-weight: bold;
                }
            </style>

            <div class="card">
                <h3>Сума покупок</h3>
                
                <input id="priceInput" type="number" min="1" placeholder="Введіть суму покупки">

                <button id="addBtn">Додати покупку</button>

                <div id="list" class="list"></div>

                <div id="result" class="result">Сума: 0 грн</div>
            </div>
        `;
    }

    private attachEvents() {
        const btn = this.root.querySelector('#addBtn') as HTMLButtonElement;
        btn.addEventListener('click', () => this.addPurchase());
    }

    private addPurchase() {
        const input = this.root.querySelector('#priceInput') as HTMLInputElement;
        const list = this.root.querySelector('#list') as HTMLDivElement;
        const sumText = this.root.querySelector('#result') as HTMLDivElement;

        const value = parseFloat(input.value);

        if (isNaN(value) || value <= 0) {
            alert("Введіть коректне число!");
            input.value = "";
            return;
        }

        // Додаємо в список
        const item = document.createElement('div');
        item.className = 'item';
        item.textContent = `${value} грн`;
        list.appendChild(item);

        // Оновлюємо суму
        const currentSum = parseFloat(sumText.textContent!.replace(/\D+/g, "")) || 0;
        sumText.textContent = `Сума: ${currentSum + value} грн`;

        input.value = "";
    }
}

customElements.define('shopping-component', ShoppingComponent);
