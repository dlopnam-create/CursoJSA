import { html, render } from 'https://unpkg.com/lit-html?module'

export class DialogoPosiciones extends HTMLElement {

    #posision = 'center center'
    #titulo = 'Título'
    #contenido = 'Contenido del dialog'
    #mostrado = false
    #shadow

    constructor() {
        super()

        this.#shadow = this.attachShadow({
             mode: 'open' 
            })
    }

    connectedCallback() {
        this.#posision = this.getAttribute('posision') || this.#posision
        this.#titulo = this.getAttribute('titulo') || this.#titulo
        this.#contenido = this.getAttribute('contenido') || this.#contenido

        this.#render()
    }

    open() {
        console.log("Dialogo open")
        this.#mostrado = true
        this.#render()
    }

    close() {
        this.#mostrado = false
        console.log("Dialogo close")
        this.#render()
    }

    #getPositionClasses() {
        const [vertical, horizontal] = this.#posision.split(' ')    //identifica la posicion segun la propiedad pasada en posision
        let classes = 'dialog-container'


        //Estructura que reduce los if else anidados:

        classes += {
            top: ' top',
            bottom: ' bottom'
        }[vertical] || ' center-v'

        classes += {
            start: ' start',
            end: ' end'
        }[horizontal] || ' center-h'

        return classes
    }

    #template() {
        return html`
            <style>
                :host {
                    display: ${this.#mostrado ? 'block' : 'none'};
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1000;
                }

                .overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                }

                .dialog-container {
                    position: absolute;
                    display: flex;
                }

                .dialog-container.top { top: 20px; }
                .dialog-container.center-v { top: 50%; transform: translateY(-50%); }
                .dialog-container.bottom { bottom: 20px; }

                .dialog-container.start { left: 20px; }
                .dialog-container.center-h { left: 50%; transform: translateX(-50%); }
                .dialog-container.end { right: 20px; }

                .dialog-container.center-v.center-h {
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }

                .dialog {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
                    min-width: 300px;
                    max-width: 500px;
                    position: relative;
                }

                .dialog-header {
                    padding: 1.5rem;
                    border-bottom: 1px solid #eee;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .dialog-title {
                    font-size: 1.25rem;
                    font-weight: bold;
                    margin: 0;
                }

                .close-x {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #666;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                }

                .close-x:hover {
                    background: #f0f0f0;
                    color: #000;
                }

                .dialog-content {
                    padding: 1.5rem;
                }

                .dialog-footer {
                    padding: 1.5rem;
                    border-top: 1px solid #eee;
                    display: flex;
                    justify-content: flex-end;
                }

                .close-button {
                    background: #f70707;
                    color: white;
                    border: none;
                    padding: 0.5rem 1.5rem;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 1rem;
                }

                .close-button:hover {
                    background: #c40606;
                }
            </style>

            <div class="overlay" @click=${() => this.close()}></div>

            <div class=${this.#getPositionClasses()}>
                <div class="dialog">
                    <div class="dialog-header">
                        <h2 class="dialog-title">${this.#titulo}</h2>
                        <button class="close-x" @click=${() => this.close()}> ×  </button>
                    </div>

                    <div class="dialog-content">${this.#contenido}</div>

                    <div class="dialog-footer">
                        <button class="close-button" @click=${() => this.close()}>  Cerrar  </button>
                    </div>
                </div>
            </div>
        `
    }

    #render() {
        console.log("Renderizando dialog...")
        render(this.#template(), this.#shadow)
    }
}

customElements.define('canarias-dlopez-dialog', DialogoPosiciones)
