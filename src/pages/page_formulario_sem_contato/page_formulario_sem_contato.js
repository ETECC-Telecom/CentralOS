import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';

import { disparar_notificacao } from '../../controller/disparar_notificacao';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';

export class Page_Formulario_Sem_Contato extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {
        Relatorio: { type: Object },
        cliente: { type: String },
        minutos_perdidos: { type: Number },
        quantidade_visitas: { type: Number },
        observacao: { type: String },
    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();
        this.Relatorio = new Controller_Relatorio_Externo();
        this.Relatorio.Set_Categoria("Cliente_sem_Contato")

        // Relatorio.dados.Set_cliente("RAPHAEL DOS ANJOS");
        // Relatorio.dados.Set_minutos_perdidos(50);
        // Relatorio.dados.Set_quantidade_visitas(2);
        // Relatorio.dados.Set_observacao("Teste de relatorio...");
    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit
        this.cliente = this.Relatorio.dados.Get_cliente() ?? "";
        this.minutos_perdidos = this.Relatorio.dados.Get_minutos_perdidos() ?? "";
        this.quantidade_visitas = this.Relatorio.dados.Get_quantidade_visitas() ?? "";
        this.observacao = this.Relatorio.dados.Get_observacao() ?? "";
    }

    _Enviar_Formulario = async () => {
        if (this.Relatorio.dados.Get_cliente() === null) {
            disparar_notificacao("aviso", "O nome de Cadastro precisa ser preenchido!")
            return
        }

        //Disabilita o Botão para n enviar Mulplicas Requisições
        const BOTAO_ENVIAR = this.shadowRoot.getElementById("btn_enviar")
        BOTAO_ENVIAR.disabled = true;

        disparar_notificacao("info", "Estamos Enviando seu Relatório!");

        const SUCESSO = await this.Relatorio.Enviar_Relatorio();

        if (SUCESSO) {
            disparar_notificacao("sucesso", "Salvo com sucesso na Aba Sem Contato");
            this.Relatorio.Set_Sinc(true);
        } else {
            disparar_notificacao("aviso", "Não conseguimos encaminhar para a planilha!");
        }

        await this.Relatorio.Salvar()

        BOTAO_ENVIAR.disabled = false;
        this._Limpar_Formulario();

    }

    _Enviar_Formulario_Whats = () => {
        
        if (this.Relatorio.dados.Get_cliente() === null) {
            disparar_notificacao("aviso", "O nome de Cadastro precisa ser preenchido!")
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

    _Limpar_Formulario = () => {
        this.Relatorio.dados.Set_cliente(null);
        this.Relatorio.dados.Set_minutos_perdidos(0);
        this.Relatorio.dados.Set_quantidade_visitas(0);
        this.Relatorio.dados.Set_observacao(null);

        this.cliente = null
        this.minutos_perdidos = "0"
        this.quantidade_visitas = "0"
        this.observacao = null

    }

    _Set_cliente = () => {
        const VALOR = this.shadowRoot.getElementById("cliente").value;
        if (VALOR === "") this.Relatorio.dados.Set_cliente(null);

        this.Relatorio.dados.Set_cliente(VALOR);
        this.cliente = this.Relatorio.dados.Get_cliente();

    }
    _Set_minutos_perdidos = () => {
        const VALOR = this.shadowRoot.getElementById("minutos_perdidos").value;
        if (VALOR === "") this.Relatorio.dados.Set_minutos_perdidos(0);

        this.Relatorio.dados.Set_minutos_perdidos(parseInt(VALOR));
        this.minutos_perdidos = this.Relatorio.dados.Get_minutos_perdidos();

    }
    _Set_quantidade_visitas = () => {
        const VALOR = this.shadowRoot.getElementById("quantidade_visitas").value;
        if (VALOR === "") this.Relatorio.dados.Set_quantidade_visitas(0);

        this.Relatorio.dados.Set_quantidade_visitas(parseInt(VALOR));
        this.quantidade_visitas = this.Relatorio.dados.Get_quantidade_visitas();


    }
    _Set_observacao = () => {
        const VALOR = this.shadowRoot.getElementById("observacao").value;
        this.Relatorio.dados.Set_observacao(VALOR);
        this.observacao = this.Relatorio.dados.Get_observacao();

    }

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo - Sem Contato"
                retorno="/relatorio_externo"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <article>
                <div class="container-grupo" style="margin-top: 10px;">
                    <div>
                        <div class="form-group">
                            <label for="fname" class="form-label">Nome do Cadastro:</label>
                            
                            <input 
                                @change="${this._Set_cliente}"
                                placeholder="Nome do cadastro copiado da OS no MK" type="text" id="cliente" name=""
                                .value="${this.cliente}" 
                                class="form-input">
                        </div>

                        <div class="form-group">
                            <label for="fname" class="form-label">Tempo de Espera:</label>
                            
                            <input 
                                @change="${this._Set_minutos_perdidos}"
                                placeholder="Tempo apróximado aguardando para seguir rota/iniciar OS" type="number" id="minutos_perdidos" name=""
                                .value="${this.minutos_perdidos}" 
                                class="form-input">
                        </div>

                        <div class="form-group">
                            <label for="fname" class="form-label">Qtd de Visitas:</label>
                            
                            <input 
                                @change="${this._Set_quantidade_visitas}"
                                placeholder="Quantas visitas já realizou nesse cliente Sem Contato?" type="number" id="quantidade_visitas" name=""
                                .value="${this.quantidade_visitas}" 
                                class="form-input">
                        </div>

                        <div class="form-group">
                            <label for="fname" class="form-label">Relatório Adicional:</label>
                            
                            <textarea
                                @change="${this._Set_observacao}"
                                @input=""
                                placeholder=""
                                id="observacao" name="" rows="" cols="" class="form-textarea"
                                .value="${this.observacao}"></textarea>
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
customElements.define('page-formulario-sem-contato', Page_Formulario_Sem_Contato);