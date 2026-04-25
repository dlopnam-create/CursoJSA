import { html, render } from 'https://unpkg.com/lit-html?module'

export class CheckboxGrid extends HTMLElement {
    #count = 6                  //por defecto sera  6 posibles comensales, pero se puede pasar por parametro (propiedad)
    #seleccion = new Set()      //Guarda la seleccion actual
    #shadow

    constructor() {
        super()

        this.#shadow = this.attachShadow({ 
            mode: 'open' 
        })
    }

    connectedCallback() {
        this.#count = parseInt(this.getAttribute('count')) || this.#count

        this.#render()
    }

    #toggle(value, checked) {
        if (checked) {
            this.#seleccion.add(value)
        } else {
            this.#seleccion.delete(value)
        }

        this.dispatchEvent(
            new CustomEvent(
                'checkbox-seleccion-change',
                {
                    bubbles: true,
                    composed: true,
                    detail: {
                        selected: Array.from(this.#seleccion).sort((a, b) => a - b)
                    }
                }
            )
        )

        this.#render()
    }

    #template() {
        const values = Array.from({ length: this.#count }, (_, i) => i + 1)

        return html`
            <style>
                :host {
                    display: block;
                    padding: 1rem;
                }

                .grid-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
                    gap: 0.5rem;
                    margin-bottom: 1rem;
                }

                .checkbox-item {
                    position: relative;
                }

                .checkbox-input {
                    position: absolute;
                    opacity: 0;
                    width: 0;
                    height: 0;
                }

                .checkbox-label {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                    border: 2px solid #ddd;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                    background: white;
                    font-size: 1.2rem;
                    font-weight: 500;
                }

                .checkbox-label:hover {
                    border-color: #f70707;
                }

                .checkbox-input:checked + .checkbox-label {
                    background: #f70707;
                    color: white;
                    border-color: #f70707;
                }

                .selected-container {
                    padding: 1rem;
                    background: #f8f9fa;
                    border-radius: 8px;
                    min-height: 50px;
                }

                .selected-title {
                    font-weight: bold;
                    margin-bottom: 0.5rem;
                    color: #333;
                }

                .selected-items {
                    color: #666;
                }
            </style>

            <div class="grid-container">
                ${values.map((value) => html`
                    <div class="checkbox-item">
                        <input
                            class="checkbox-input"
                            id=${`checkbox-${value}`}
                            type="checkbox"
                            .checked=${this.#seleccion.has(value)}
                            @change=${(ev) => this.#toggle(value, ev.target.checked)}>

                        <label
                            class="checkbox-label"
                            for=${`checkbox-${value}`}>
                            ${value}
                        </label>
                    </div>
                `)}
            </div>

            <div class="selected-container">
                <div class="selected-items">
                Seleccionados:
                    ${Array.from(this.#seleccion).sort((a, b) => a - b).join(' - ')   
                        //ordena el array con la funcion arrow, y lo separa por lineas para que quede mas elegante
                    }
                </div>
            </div>
        `
    }

    #render() {
        render(this.#template(), this.#shadow)
    }
}

customElements.define('canarias-dlopez-checkbox', CheckboxGrid)
