import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";


export class Componente_Card_Formulario extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        titulo: {type:String},
        descricao: {type:String},
        url: {type:String}
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.icone = "Vazio"
        this.titulo = "Não Informado"
        this.descricao = "Descrição não informada"
        this.url = "/"
    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit

    }

    render() {
        return html`
            <a class="container" href="${this.url}">
                <div>
                    <slot name="icone"></slot>
                </div>
                <div>
                    <h3>${this.titulo}</h3>
                    <hr>
                    <p>${this.descricao}</p>
                </div>
            </a>
        `;
    }
}

// 2. Em vez de @customElement, use o registro manual
customElements.define('card-formulario', Componente_Card_Formulario);