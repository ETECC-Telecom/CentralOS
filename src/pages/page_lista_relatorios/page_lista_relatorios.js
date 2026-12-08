import { LitElement, html, css, unsafeCSS } from 'lit';
import globalStyle from "./index.css?inline";
import { Header_Page_OS } from '../../components/header_page_os/header_page_os';
import { Menu_Inferior } from '../../components/menu_inferior/menu_inferior';
import { buscarRelatoriosFiltrados } from '../../model/Service_Dados_Planilha';
import { db_get_item_planilha } from '../../model/Service_Dados_Planilha';
import { Sinc_Dados_Planilha } from '../../controller/relatorio_externo/Sinc_Dados_Planilha';

import Controller_Relatorio_Externo from '../../controller/relatorio_externo/Controller_Relatorio_Externo';
import { Marked } from 'marked';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { Icone_Close } from '../../components/icones/icone_close';
import { Icone_Seta_Down } from '../../components/icones/icone_seta_down';

import { Criar_Arquivo_Markdown } from '../../controller/relatorio_externo/Criar_Arquivo_Markdown';

import { CATEGORIAS_PLANILHAS } from '../../data/variaveis_planilha';

export class Page_Lista_Relatorios extends LitElement {
	// 1. Em vez de @property, use o objeto static properties
	static properties = {
		relatorios: { type: Array },
		relatorio: { type: Object },
		categoria: { type: String },
		mes: { type: String },
		ano: { type: String },
		modal: { type: Boolean },
		conteudoMarkdown: { type: String },
		modal_download: { type: Boolean },
	};

	static get styles() {
		return css`${unsafeCSS(globalStyle)}`;
	}

	constructor() {
		super();
		const hoje = Temporal.Now.plainDateISO();
		this.mes = hoje.month;
		this.ano = hoje.year;
		this.categoria = "todos";
		this.relatorios = [];
		this.modal = false
		this.modal_download = false;

		this.conteudoMarkdown = '# Relatório Padrão\n\nNenhum conteúdo gerado ainda.';


		this.dicionario_categorias = {
			"Cliente_sem_Contato": "Cliente Sem Contato",
			"Atraso_Inicio_Rota": "Atraso no Inicio da Rota",
			"Motivo_Hora_Extra": "Justificativa de Horas Extras",
			"Imprevisto_Rota": "Imprevisto na Rota",
			"Desvio_Rota": "Desvio de Rota",
			"Reajuste_ponto": "Reajuste de Ponto",
			"Chuva": "Relato de Chuva",
			"Informacao_Extra": "Informações Adicionais ao Cliente",
			"Falta_Informacao": "Falta de Informação",
		}
	}

	// Executado assim que o componente é renderizado na tela
	firstUpdated() {

	}
	async connectedCallback() {
		super.connectedCallback(); // ⚠️ Sempre chame o super PRIMEIRO no Lit
		this.relatorios = await buscarRelatoriosFiltrados(this.mes, this.ano, this.categoria);
	}

	Set_mes_ano = async (e) => {
		const dataString = e.target.value;
		const anoMes = Temporal.PlainYearMonth.from(dataString);

		this.mes = anoMes.month;
		this.ano = anoMes.year;

		this._Atualizar_Lista()

	}

	Set_categoria = async (e) => {
		this.categoria = e.target.value

		this._Atualizar_Lista()
	}

	_Atualizar_Lista = async () => {
		this.relatorios = [...await buscarRelatoriosFiltrados(this.mes, this.ano, this.categoria)];
		console.log(this.relatorios)
	}

	_Renderizar_Relatorio = async (id) => {
		const RELATORIO = await db_get_item_planilha(id)
		const OBJETO_RELATORIO = new Controller_Relatorio_Externo();
		const marked = new Marked();

		OBJETO_RELATORIO.Importar_Objeto(RELATORIO)

		//Covnerte o Markdown para HTML para ser renderizado no modal:
		const HTMLParse = await marked.parse(OBJETO_RELATORIO.Exportar_MD());

		this.relatorio = HTMLParse;

		this.modal = true;
	}

	_Gerar_Relatorio_Markdown = async () => {
		this._Atualizar_Lista();

		this.conteudoMarkdown = await Criar_Arquivo_Markdown(this.relatorios, this.mes, this.ano)
		this.modal_download = true;
	}

	// 2. O método do clique continua async apenas por causa do navigator.share, 
	// mas SEM nenhum await antes dele!

	_Compartilhar_Relatorio = async () => {

		if (navigator.canShare && navigator.canShare({ files: [this.conteudoMarkdown] })) {
			try {
				// O navigator.share é chamado imediatamente após o clique, preservando a permissão
				await navigator.share({
					title: 'Relatórios em Markdown',
					text: 'Segue o relatório consolidado.',
					files: [this.conteudoMarkdown],
				});
				return;
			} catch (error) {
				if (error.name === 'AbortError') return; // Usuário cancelou a janela, tudo bem
				console.warn('Compartilhamento cancelado ou bloqueado, fazendo download...', error);
			}
		}

		// Fallback de download caso o share falhe ou não seja suportado
		const url = URL.createObjectURL(this.conteudoMarkdown);
		const link = document.createElement('a');
		link.href = url;
		link.download = this.conteudoMarkdown.name;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);

		setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	_Sinc_dados = async() =>{
		const RETORNO = await Sinc_Dados_Planilha()
		
		if (RETORNO){
			this._Atualizar_Lista();
		}
	}

	render() {
		return html`
            <!--Retorno renderizado-->
            <header-page-os
                titulo="Lista de Relatórios"
                retorno="/"
            ></header-page-os>
            
            <!-- Campo que irá conter os elementos -->
            <br>
            <nav id="container-menu">

                <div class="form-group" style="flex:3">
                    <select 
                        @change="${e => this.Set_categoria(e)}"
                        id="categoria" name="categoria" class="form-select">
                        <option ?selected="" value="todos">Todos</option>
						${CATEGORIAS_PLANILHAS.map(element => {
			return html`
								<option ?selected="" value="${element}">${this.dicionario_categorias[element]}</option>
							`
		})}
                    </select>
                </div>

                <div class="form-group" style="flex:3">
                    <input 
                        @change="${e => this.Set_mes_ano(e)}"
                        placeholder="" type="month" id="Data" name="Data"
                        value="" 
                        class="form-input">
                </div>

                <button  
                    style="flex:1"
                    @click="${this._Gerar_Relatorio_Markdown}"
                    type="button" class="form-button">+</button>
            </nav>

			<div class="form-group" style="padding:1rem">
				<button  
                    style=""
                    @click="${this._Sinc_dados}"
                    type="button" class="form-button">Sincronizar Relatórios</button>
			</div>
			           
            <article style="padding:1rem;">
          
            <div class="table-container">
				<table class="clean-table">
					<thead>
					<tr>
						<th class="col-status">Status</th>
						<th>Registro</th>
						<th class="col-action">Relatório</th>
					</tr>
					</thead>
					<tbody>
						${this.relatorios.length === 0 ? html`
							<tr>
								<td class="col-status">
								
								</td>
								<td>
								<span class="item-category">Não foram encontrados relatórios</span>
								<span class="item-datetime"></span>
								</td>
								<td class="col-action">
								
								</td>
							</tr>
						`: this.relatorios.map(relatorio => {
			return html`
								<tr>
									<td class="col-status">
									${relatorio.sinc ? html`
										<span class="sync-badge synced" title="Sincronizado">
											<!-- Ícone Nuvem Check -->
											<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
											<path d="M20 6L9 17l-5-5"/>
											</svg>
										</span>
									`: html`
										<span class="sync-badge pending" title="Não sincronizado">
											<!-- Ícone Alerta / Pendente -->
											<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
											<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
											<path d="M3 3v5h5"/>
											<path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
											<path d="M16 16h5v5"/>
											</svg>
										</span>
									`}
									
									</td>
									<td>
									<span class="item-category">${this.dicionario_categorias[relatorio.categoria]}</span>
									<span class="item-datetime">Data e Hora: ${relatorio.data} - ${relatorio.hora}</span>
									</td>
									<td class="col-action">
									<button class="btn-report" title="Ver Relatório" @click="${e => this._Renderizar_Relatorio(relatorio.id)}">
										<!-- Ícone Documento/Relatório -->
										<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
										<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
										<polyline points="14 2 14 8 20 8"/>
										<line x1="16" y1="13" x2="8" y2="13"/>
										<line x1="16" y1="17" x2="8" y2="17"/>
										</svg>
									</button>
									</td>
								</tr>
						`
		})}
							
					</tbody>
				</table>
			</div>
			<br><br><br>
            </article>
						

            <menu-inferior></menu-inferior>

			<!--Modal de apresentação-->

			${this.modal ? html`
			
			<div class="container_modal_background">
				<div class="container_modal">
					<div>
					<br>
						${unsafeHTML(this.relatorio)}
					</div>
					<div style="display:flex; justify-content: end; padding:.6rem;">
						<button 
							@click="${e => this.modal = false}"
							style="width:45px; height: 45px; display:flex, justify-content: center; align-items: center;"
							type="button" class="form-button"><icone-close></icone-close></button>
					</div>
				</div>        
			</div>

			`: ""}

			${this.modal_download ? html`
			
			<div class="container_modal_background">
				<div class="container_modal">
					<div>
					<br>
						<h2>Clique no Botão para Download</h2>
					</div>
					
					<div 
						@click="${this._Compartilhar_Relatorio}"
						style="text-align:center; background-color:var(--cards-background); color: var(--btn-background-color-invert); padding:1rem; border-radius: var(--border-radius)"
						>
						<h2>Download do Relatório!</h2><icone-seta-down></icone-seta-down>
					</div>

					<div style="display:flex; justify-content: end; padding:.6rem;">
						<button 
							@click="${e => this.modal_download = false}"
							style="width:45px; height: 45px; display:flex, justify-content: center; align-items: center;"
							type="button" class="form-button"><icone-close></icone-close></button>
					</div>

					
				</div>        
			</div>

			`: ""}
        `;
	}
}

// 2. Em vez de @customElement, use o registro manual
customElements.define('page-lista-relatorio', Page_Lista_Relatorios);