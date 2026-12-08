import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';
import { Formatar_Data } from '../../controller/Formatar_data';

import { disparar_notificacao } from '../../controller/disparar_notificacao';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';

export class page_formulario_reajuste_ponto extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        Relatorio: {type:Object},
        motivo: {type:String},
        lista: {type:Array},
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.Relatorio = new Controller_Relatorio_Externo();
        this.Relatorio.Set_Categoria("Reajuste_ponto")
        this.lista = []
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
            disparar_notificacao("aviso", "Você precisa justificar o motivo do reajuste!")
            return
        }
        if (this.Relatorio.dados.Get_data() === null){
            disparar_notificacao("aviso", "Você precisa informar a data do ocorrido!")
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

    _Limpar_Formulario = ()=>{
        this.Relatorio.dados.Set_motivo(null);
        this.motivo = null

    }   

    _Set_motivo = () =>{
        const VALOR = this.shadowRoot.getElementById("motivo").value;
        this.Relatorio.dados.Set_motivo(VALOR);
        this.motivo = this.Relatorio.dados.Get_motivo();

    }

    _Set_ponto = (e) => {

        //Valida se estamos inserindo ou retirando o valor
        if(e.target.checked){
            this.lista = [e.target.value, ...this.lista]
        }else{
            const valorParaRemover = e.target.value;
            const resultado = this.lista.filter(element => element !== valorParaRemover);
            this.lista = resultado;
        }

        this.Relatorio.dados.Set_ponto(this.lista);
    }

    _Set_data = (e) => {
        this.Relatorio.dados.Set_data(Formatar_Data(e.target.value));
    }

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo - Reajuste de Ponto"
                retorno="/relatorio_externo"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <article>
                <div class="container-grupo" style="margin-top: 10px;">
                    <div>
                        
                        <div class="form-group">
                            <label for="fname" class="form-label">Data do Reajuste:</label>
                            
                            <input 
                                @change="${e=>this._Set_data(e)}"
                                placeholder="" type="date" id="data" name=""
                                .value="" 
                                class="form-input">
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

                        <div class="form-group">
                            <label for="fname" class="form-label">Quais Pontos foram Ajustados?</label>

                            <div class="form-group-row">
                                <input
                                    ?checked=""
                                    @change="${e=>this._Set_ponto(e)}"
                                    type="checkbox" id="info1" name="info" value="Entrada" class="form-checkbox">
                                <label for="info1" class="form-label-inline">Entrada</label>
                            </div>
                            <div class="form-group-row">
                                <input
                                    ?checked=""
                                    @change="${e=>this._Set_ponto(e)}"
                                    type="checkbox" id="info2" name="info" value="Saída" class="form-checkbox">
                                <label for="info2" class="form-label-inline">Saída</label>
                            </div>
                            <div class="form-group-row">
                                <input
                                    ?checked=""
                                    @change="${e=>this._Set_ponto(e)}"
                                    type="checkbox" id="info3" name="info" value="Entrada Almoço" class="form-checkbox">
                                <label for="info3" class="form-label-inline">Entrada Almoço</label>
                            </div>
                            <div class="form-group-row">
                                <input
                                    ?checked=""
                                    @change="${e=>this._Set_ponto(e)}"
                                    type="checkbox" id="info4" name="info" value="Saída Almoço" class="form-checkbox">
                                <label for="info4" class="form-label-inline">Saída Almoço</label>
                            </div>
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
customElements.define('page-formulario-reajuste-ponto', page_formulario_reajuste_ponto);