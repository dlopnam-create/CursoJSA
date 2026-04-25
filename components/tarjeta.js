import { html, render } from 'https://unpkg.com/lit-html?module'

const iconosComida = {
    pizza: '🍕',
    burger: '🍔',
    hotdog: '🌭',
    patatas: '🍟',
    pollo: '🍗',
    carne: '🥩',
    pescado: '🐟',
    sushi: '🍣',
    ramen: '🍜',
    ensalada: '🥗',
    fruta: '🍎',
    platano: '🍌',
    sandia: '🍉',
    helado: '🍨',
    pastel: '🍰',
    donut: '🍩',
    galleta: '🍪',
    cafe: '☕',
    cerveza: '🍺',
    vino: '🍷',
    default: '🍽️'
}

export class Tarjeta extends HTMLElement {

    #precio = 0
    #icono = iconosComida.default
    #descripcion = 'Inicial'
    #shadow

    constructor() {
        super()

        this.#shadow = this.attachShadow({ mode: 'open' })
    }

    connectedCallback() {
        this.#descripcion = this.getAttribute('descripcion') || this.#descripcion
        this.#precio = this.getAttribute('precio') || this.#precio
        this.#icono = iconosComida[this.getAttribute('icono')] || iconosComida.default

        this.#render()
    }

    #template() {
        return html`
            <style>
                :host {
                    display: block;
                    border: 1px solid #e5e7eb;
                    padding: 2rem;
                    margin: 0.5rem;
                    border-radius: 16px;
                    background: white;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    text-align: center;
                }

                .icon {
                    font-size: 2rem;
                    margin-bottom: 0.5rem;
                }

                .description {
                    font-size: 2rem;
                    font-weight: bold;
                    color: #1f2937;
                    margin-bottom: 0.25rem;
                }

                .price {
                    font-size: 2rem;
                    color: #6b7280;
                }
            </style>

            <div class="icon">${this.#icono}</div>
            <div class="price">${this.#precio} €</div>
            <div class="description">${this.#descripcion}</div>
        `
    }

    #render() {
        render(this.#template(), this.#shadow)
    }
}

customElements.define('canarias-dlopez-tarjeta', Tarjeta)
