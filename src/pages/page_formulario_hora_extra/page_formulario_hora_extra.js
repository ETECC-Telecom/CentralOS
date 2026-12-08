import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';

import { disparar_notificacao } from '../../controller/disparar_notificacao';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';

import { HORA_EXTRA } from '../../data/variaveis_planilha';

export class page_formulario_hora_extra extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        Relatorio: {type:Object},
        motivo: {type:String},
        categoria: {type:Number},
        
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.Relatorio = new Controller_Relatorio_Externo();
        this.Relatorio.Set_Categoria("Motivo_Hora_Extra");
        this.Relatorio.dados.Set_categoria("Logística");

    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit
        this.motivo = this.Relatorio.dados.Get_motivo();
    }

    _Enviar_Formulario = async () =>{
        if (this.Relatorio.dados.Get_motivo() === null){
            disparar_notificacao("aviso", "Você precisa justificar a hora extra!")
            return
        }       
        
        //Disabilita o Botão para n enviar Mulplicas Requisições
        const BOTAO_ENVIAR = this.shadowRoot.getElementById("btn_enviar")
        BOTAO_ENVIAR.disabled = true;

        disparar_notificacao("info", "Estamos Enviando seu Relatório!");

        const SUCESSO = await this.Relatorio.Enviar_Relatorio();

        if (SUCESSO){
            disparar_notificacao("sucesso", "Salvo com sucesso na Aba Sem Contato");
            this.Relatorio.Set_Sinc(true);
        }else{
            disparar_notificacao("aviso", "Não conseguimos encaminhar para a planilha!");
            disparar_notificacao("aviso", "O mesmo ficará salvo nos registros internos do Sistema CentralOS!");
        }

        await this.Relatorio.Salvar()
        
        BOTAO_ENVIAR.disabled = false;
        this._Limpar_Formulario();

    }

    _Limpar_Formulario = ()=>{
        this.Relatorio.dados.Set_motivo(null);
        
        this.motivo = null

    }   

    _Set_categoria = () =>{
        const VALOR = this.shadowRoot.getElementById("categoria").value;
        
        this.Relatorio.dados.Set_categoria(VALOR);
        this.categoria = this.Relatorio.dados.Get_categoria();


    }
    _Set_motivo = () =>{
        const VALOR = this.shadowRoot.getElementById("motivo").value;
        this.Relatorio.dados.Set_motivo(VALOR);
        this.motivo = this.Relatorio.dados.Get_motivo();

    }

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo - Motivo de Hora Extra"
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
                                ${HORA_EXTRA.map(item => {
                                    return html`
                                        <option ?selected="" value="${item}">${item}</option>
                                    `
                                })}
                                
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="fname" class="form-label">Justificativa da Hora Extra:</label>
                            
                            <textarea
                                @change="${this._Set_motivo}"
                                @input=""
                                placeholder=""
                                id="motivo" name="" rows="" cols="" class="form-textarea"
                                .value="${this.motivo}"></textarea>
                        </div>
                    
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
customElements.define('page-formulario-hora-extra', page_formulario_hora_extra);