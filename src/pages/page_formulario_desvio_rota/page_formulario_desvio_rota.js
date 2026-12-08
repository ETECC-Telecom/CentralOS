import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';

import { disparar_notificacao } from '../../controller/disparar_notificacao';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';

import { DESVIO_ROTA } from '../../data/variaveis_planilha';

export class page_formulario_desvio_rota extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        Relatorio: {type:Object},
        motivo: {type:String},
        torre: {type:Boolean},
        
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.Relatorio = new Controller_Relatorio_Externo();
        this.Relatorio.Set_Categoria("Desvio_Rota")
        this.Relatorio.dados.Set_categoria("QAP")

    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit
        this.motivo = this.Relatorio.dados.Get_motivo();
        this.torre = this.Relatorio.dados.Get_torre();
    }

    _Enviar_Formulario = async () =>{
        if (this.Relatorio.dados.Get_motivo() === null){
            disparar_notificacao("aviso", "Você precisa cadastrar o motivo do desvio!")
            return
        }       
        
        //Disabilita o Botão para n enviar Mulplicas Requisições
        const BOTAO_ENVIAR = this.shadowRoot.getElementById("btn_enviar")
        BOTAO_ENVIAR.disabled = true;

        disparar_notificacao("info", "Estamos Enviando seu Relatório!");

        const SUCESSO = await this.Relatorio.Enviar_Relatorio();

        if (SUCESSO){
            disparar_notificacao("sucesso", "Salvo com sucesso na Planilha");
            this.Relatorio.Set_Sinc(true);
        }else{
            disparar_notificacao("aviso", "Não conseguimos encaminhar para a planilha!");
        }

        await this.Relatorio.Salvar()
        
        BOTAO_ENVIAR.disabled = false;
        this._Limpar_Formulario();

    }

    _Enviar_Formulario_Whats = () => {
        
        if (this.Relatorio.dados.Get_motivo() === null){
            disparar_notificacao("aviso", "Você precisa cadastrar o motivo do desvio!")
            return
        }      

        const Mensagem = this.Relatorio.dados.Exportar_mensagem_whats();

        // Codifica a mensagem para o formato de URL (mantém quebras de linha e emojis seguros)
        const Mensagem_Codificada = encodeURIComponent(Mensagem);
       
        // Monta o link universal do WhatsApp web/app
        const Link_WhatsApp = `https://api.whatsapp.com/send?text=${Mensagem_Codificada}`;

        // // Abre o WhatsApp em uma nova aba/janela (ou dispara o app no celular)
        window.open(Link_WhatsApp, '_blank');

    }

    _Limpar_Formulario = ()=>{
        this.Relatorio.dados.Set_motivo(null);
        this.motivo = null

    }   

    _Set_motivo = () =>{
        const VALOR = this.shadowRoot.getElementById("motivo").value;
        this.Relatorio.dados.Set_motivo(VALOR);
        this.motivo = this.Relatorio.dados.Get_motivo();

    }

    _Set_torre = (e) =>{

        const VALOR = e.target.value === 'true'?true:false;

        this.Relatorio.dados.Set_torre(VALOR);

    }

    _Set_categoria = () =>{
        const VALOR = this.shadowRoot.getElementById("categoria").value;
        this.Relatorio.dados.Set_categoria(VALOR);
        this.torre = VALOR;

    }

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo - Desvio na Rota"
                retorno="/relatorio_externo"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <article>
                <div class="container-grupo" style="margin-top: 10px;">
                    <div>

                        <div class="form-group">
                            <label for="categoria" class="form-label">Categoria</label>
                            <select 
                                @change="${this._Set_categoria}"
                                id="categoria" name="categoria" class="form-select">
                                ${DESVIO_ROTA.map(item => {
                                    return html`
                                        <option ?selected="" value="${item}">${item}</option>
                                    `
                                })}
                                
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="categoria" class="form-label">Torre Ciente?</label>

                            <div @change="${ e => this._Set_torre(e)}" class="radio-input">
                                <label>
                                    <input ?checked="${this.torre === true?true:false}" 
                                    value="true" 
                                    name="value-radio" 
                                    id="value-1" 
                                    type="radio" />
                                    <span>S i m</span>
                                </label>
                                <label>
                                    <input ?checked="${this.torre === false?true:false}" 
                                    value="false" 
                                    name="value-radio" 
                                    id="value-2" 
                                    type="radio" />
                                    <span>N ã o</span>
                                </label>
                                <span class="selection"></span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="fname" class="form-label">Relato do Imprevisto:</label>
                            
                            <textarea
                                @change="${this._Set_motivo}"
                                @input=""
                                placeholder=""
                                id="motivo" name="" rows="15" cols="" class="form-textarea"
                                .value="${this.motivo}"></textarea>
                        </div>
                        <button 
                            @click="${this._Enviar_Formulario_Whats}"
                            type="button" class="form-button">Enviar Whatsapp</button>
                    
                    </div>

                    <div>
                        <div class="btn_group">
                            <button 
                                @click="${this._Limpar_Formulario}"
                                type="button" style="background-color: var(--btn-background-color); color: var(--btn-background-color-invert)" class="form-button">Limpar</button>
                            <button 
                                @click="${this._Enviar_Formulario}"
                                id="btn_enviar"
                                type="button" class="form-button">Enviar</button>                        
                        </div>
                        <br><br><br>
                    </div>

                    
                </div>
            </article>

            <menu-inferior></menu-inferior>
        `;
    }
}

// 2. Em vez de @customElement, use o registro manual
customElements.define('page-formulario-desvio-rota', page_formulario_desvio_rota);