import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';

//Icones
import { Icone_Boas_Praticas } from '../../components/icones/icone_boas_praticas';
import { Icone_Cliente_Sem_Contato } from '../../components/icones/icone_cliente_sem_contato';
import { Icone_Atraso_Inicio_Rota } from '../../components/icones/icone_atraso_inicio_rota';
import { Icone_Imprevisto_Rota } from '../../components/icones/icone_imprevisto_rota';
import { Icone_Desvio_Rota } from '../../components/icones/icone_desvio_rota';
import { Icone_Ajuste_Ponto } from '../../components/icones/icone_ajuste_ponto';
import { Icone_Chuva } from '../../components/icones/icone_chuva';
import { Icone_Justificar_Hora_Extra } from '../../components/icones/icone_justificar_hora_extra';

import { Componente_Card_Formulario } from '../../components/componente_card_formulario/componente_card_formulario';

export class Page_Relatorio_Externo extends LitElement {
    // 1. Em vez de @property, use o objeto static properties
    static properties = {

    };

    static get styles() {
        return css`${unsafeCSS(globalStyle)}`;
    }

    constructor() {
        super();

    }

    // Executado assim que o componente é renderizado na tela
    firstUpdated() {

    }
    connectedCallback() {
        super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit

    }

    render() {
        return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Relatório Externo"
                retorno="/"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <article>
                <div id="container-os">
                    <card-formulario
                        titulo = "Cliente Sem Contato"
                        descricao = "Relatório voltado aos clientes sem contato em qualquer tentativa!"
                        url = "formulario_cliente_sem_contato">
                        <icone-cliente-sem-contato slot="icone" style="--icon-size: 4.5rem;"></icone-cliente-sem-contato>
                    </card-formulario>

                    
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Atraso Inicio de Rota"
                        descricao = "Relatório voltado a justificativa de atrasos no inicio da Rota!"
                        url = "formulario_atraso_rota">
                        <icone-atraso-inicio-rota slot="icone" style="--icon-size: 4.5rem;"></icone-atraso-inicio-rota>
                    </card-formulario>
                    
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Justificativa de Hora Extra"
                        descricao = "Relatório voltado a justificativa de hora extra extrema!"
                        url = "formulario_hora_extra">
                        <icone-justificar-hora-extra slot="icone" style="--icon-size: 4.5rem;"></icone-justificar-hora-extra>
                    </card-formulario>
        
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Imprevisto na Rota"
                        descricao = "Relatório voltado a justificativa de qualquer problema que ocorrer durante a rota!"
                        url = "formulario_imprevisto_rota">
                        <icone-imprevisto_rota slot="icone" style="--icon-size: 4.5rem;"></icone-imprevisto_rota>
                    </card-formulario>
        
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Desvio na Rota"
                        descricao = "Relatório voltado a justificativa de qualquer desvio necessário!"
                        url = "formulario_desvio_rota">
                        <icone-desvio-rota slot="icone" style="--icon-size: 4.5rem;"></icone-desvio-rota>
                    </card-formulario>
        
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Reajuste de Ponto"
                        descricao = "Relatório voltado a justificativa de reajuste de ponto seja por bug ou qualquer outro motivo!"
                        url = "formulario_reajuste_ponto">
                        <icone-ajuste-ponto slot="icone" style="--icon-size: 4.5rem;"></icone-ajuste-ponto>
                    </card-formulario>
        
                </div>

                <div id="container-os">
                    <card-formulario
                        titulo = "Relatar Chuva"
                        descricao = "Formulário para relatar dias de chuva!"
                        url = "formulario_chuva">
                        <icone-chuva slot="icone" style="--icon-size: 4.5rem;"></icone-chuva>
                    </card-formulario>
        
                </div>
                

                
                <br><br><br>
            </article>

            <menu-inferior></menu-inferior>
        `;
    }
}

// 2. Em vez de @customElement, use o registro manual
customElements.define('page-relatorio-externo', Page_Relatorio_Externo);