import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';

import { disparar_notificacao } from '../../controller/disparar_notificacao';
import { CIDADES } from '../../data/variaveis_planilha';
import { INTENSIDADE } from '../../data/variaveis_planilha';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';

export class page_formulario_chuva extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        Relatorio: {type:Object},
        motivo: {type:String},
        
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.Relatorio = new Controller_Relatorio_Externo();
        this.Relatorio.Set_Categoria("Chuva")

    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit
        this.motivo = this.Relatorio.dados.Get_relatorio();
        this.Relatorio.dados.Set_cidade("Praia Grande");
        this.Relatorio.dados.Set_categoria("Forte");
    }

    _Enviar_Formulario = async () =>{
                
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
        
        const Mensagem = this.Relatorio.dados.Exportar_mensagem_whats();

        // Codifica a mensagem para o formato de URL (mantém quebras de linha e emojis seguros)
        const Mensagem_Codificada = encodeURIComponent(Mensagem);
       
        // Monta o link universal do WhatsApp web/app
        const Link_WhatsApp = `https://api.whatsapp.com/send?text=${Mensagem_Codificada}`;

        // // Abre o WhatsApp em uma nova aba/janela (ou dispara o app no celular)
        window.open(Link_WhatsApp, '_blank');

    }

    _Limpar_Formulario = ()=>{
        this.Relatorio.dados.Set_relatorio(null);
        this.motivo = null

    }   

    _Set_motivo = () =>{
        const VALOR = this.shadowRoot.getElementById("motivo").value;
        this.Relatorio.dados.Set_relatorio(VALOR);
        this.motivo = this.Relatorio.dados.Get_relatorio();

    }

    _Set_Categoria = (e) => {
        this.Relatorio.dados.Set_categoria(e.target.value)
    }

    _Set_Cidade = (e) => {
        this.Relatorio.dados.Set_cidade(e.target.value)
    }

    _Set_Parado = (e) => {
        const VALOR = e.target.value === "true"?true:false;
        this.Relatorio.dados.Set_parado(VALOR)
    }

    

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo - Chuva"
                retorno="/relatorio_externo"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <article>
            
                <div class="container-grupo" style="margin-top: 10px;">
                    <div>
                        
                        <div class="form-group">
                            <label for="cidade" class="form-label">Cidade:</label>
                            <select 
                                @change="${e=> this._Set_Cidade(e)}"
                                id="cidade" name="cidade" class="form-select">
                                ${CIDADES.map(item=>{
                                    return html`
                                        <option ?selected="" value="${item}">${item}</option>
                                    `
                                })}
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="parentesco" class="form-label">Intensidade:</label>
                            <select 
                                @change="${e=> this._Set_Categoria(e)}"
                                id="parentesco" name="parentesco" class="form-select">
                                ${INTENSIDADE.map(item=>{
                                    return html`
                                        <option ?selected="" value="${item}">${item}</option>
                                    `
                                })}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="parentesco" class="form-label">Precisou parar a Rota?</label>
                            <div @change="${e=>this._Set_Parado(e)}" class="radio-input">
                                <label>
                                    <input ?checked="${this.Relatorio.dados.Get_parado() === true? true:false}" 
                                    value="true" 
                                    name="value-radio" 
                                    id="value-1" 
                                    type="radio" />
                                    <span>S i m</span>
                                </label>
                                <label>
                                    <input ?checked="${this.Relatorio.dados.Get_parado() === false? true:false}" 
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
                            <label for="fname" class="form-label">Relatório:</label>
                            
                            <textarea
                                @change="${this._Set_motivo}"
                                @input=""
                                placeholder=""
                                id="motivo" name="" rows="10" cols="" class="form-textarea"
                                .value="${this.motivo}"></textarea>
                        </div>

                        <button 
                            @click="${this._Enviar_Formulario_Whats}"
                            type="button" class="form-button">Enviar Whatsapp</button><br>
                    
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
customElements.define('page-formulario-chuva', page_formulario_chuva);