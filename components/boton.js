import { html, render } from 'https://unpkg.com/lit-html?module'

export class Boton extends HTMLElement {
    #variant = 'primary'     // primary, segundary, danger y ghost
    #etiqueta = 'Botón'      // nombre del boton
    #dialogoasociadoid = ''  // Identifica el Dialogo que lanza el boton.
    #shadow

    constructor() {
        super()

        this.#shadow = this.attachShadow({ 
            mode: 'open' 
        })
    }

    connectedCallback() {
        this.#variant = this.getAttribute('variant') || this.#variant
        this.#etiqueta = this.getAttribute('etiqueta') || this.#etiqueta
        this.#dialogoasociadoid = this.getAttribute('dialogoasociado-id') || this.#dialogoasociadoid

        this.#render()
    }

    #handleClick() {
    /*    this.dispatchEvent(
            new CustomEvent(
                'boton-click',
                {
                    bubbles: true,
                    composed: true,
                    detail: {
                        variant: this.#variant,
                        label: this.#etiqueta,
                        id: this.#dialogoasociadoid
                    }
                }
            )
        )
        */
        this.dispatchEvent(
            new CustomEvent(
                'open-dialog',
                {
                    bubbles: true,
                    composed: true,
                    detail: {
                        id: this.#dialogoasociadoid,
                        variant: this.#variant,
                        label: this.#etiqueta
                    }
                }
            )
        )
    }

    #template() {
        return html`
            <style>
                button {
                    font-family: sans-serif;
                    font-size: 14px;
                    padding: 0.6rem 1.2rem;
                    border-radius: 12px;
                    cursor: pointer;
                    border: 1px solid transparent;
                    transition: all 0.2s ease;
                }

                .primary {
                    background: #ef4444;
                    color: white;
                }

                .primary:hover {
                    background: #dc2626;
                }

                .secondary {
                    background: #f3f4f6;
                    color: #111827;
                    border: 1px solid #d1d5db;
                }

                .secondary:hover {
                    background: #e5e7eb;
                }

                .danger {
                    background: #fee2e2;
                    color: #dc2626;
                }

                .danger:hover {
                    background: #fecaca;
                }

                .ghost {
                    background: transparent;
                    color: #111827;
                }

                .ghost:hover {
                    background: #f3f4f6;
                }
            </style>

            <button
                class=${this.#variant}
                @click=${() => this.#handleClick()}>
                ${this.#etiqueta}
            </button>
        `
    }

    #render() {
        render(this.#template(), this.#shadow)
    }
}

customElements.define('canarias-dlopez-boton', Boton)
