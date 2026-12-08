import { LitElement, html, css, unsafeCSS } from 'lit';
import { Router } from '@lit-labs/router';


//Import das páginas
import { Home_Page } from './pages/home/home';
import { ADD_OS } from './pages/add_os/add_os';
import { Page_OS_Completa } from './pages/page_os_completa/page_os_completa';
import { Page_OS_Los } from './pages/page_os_los/page_os_los';
import { Page_OS_Chip } from './pages/page_os_chip/page_os_chip';
import { Page_OS_Retencao } from './pages/page_os_retencao/page_os_retencao';
import { Page_OS_Retirada } from './pages/page_os_retirada/page_os_retirada';
import { Page_Lista_Troca } from './pages/page_lista_troca/page_lista_troca';
import { Page_Config } from './pages/page_config/page_config';
import { Page_Sobre } from './pages/page_sobre/page_sobre';
import { Page_Lideranca } from './pages/page_lideranca/page_lidenranca';
import { Page_Treinamento } from './pages/page_treino/page_treino';
import { Page_Ficha_Treino } from './pages/pagina_ficha_treino/page_ficha_treino';

import { Gerenciar_Scripts } from './pages/gerenciar_scripts/gerenciar_scripts';
import { Page_Lista_OS } from './pages/page_lista_os/page_lista_os';

//Import dos Componentes
import { Notificacao } from './components/notificacao/notificacao';
import { registrarLog } from './controller/logger';
import { Componente_PIN } from './components/componente_PIN/componente_pin';

import { Page_Relatorio } from './pages/page_relatorio/page_relatorio';

//Páginas de Relatorios Externos
import { Page_Relatorio_Externo } from './pages/page_relatorio_externo/page_relatorio_externo';
import { Page_Formulario_Sem_Contato } from './pages/page_formulario_sem_contato/page_formulario_sem_contato';
import { page_formulario_atraso_rota } from './pages/page_formulario_atraso_rota/page_formulario_atraso_rota';
import { page_formulario_hora_extra } from './pages/page_formulario_hora_extra/page_formulario_hora_extra';
import { page_formulario_imprevisto_rota } from './pages/page_formulario_imprevisto_rota/page_formulario_imprevisto_rota';
import { page_formulario_desvio_rota } from './pages/page_formulario_desvio_rota/page_formulario_desvio_rota';
import { page_formulario_reajuste_ponto } from './pages/page_formulario_reajuste_ponto/page_formulario_reajuste_ponto';
import { page_formulario_chuva } from './pages/page_formulario_chuva/page_formulario_chuva';
import { Page_Lista_Relatorios } from './pages/page_lista_relatorios/page_lista_relatorios';

// Detecta se estamos no GitHub Pages ou Localhost
const BASE_PATH = window.location.hostname.includes('github.io')
    ? '/Scripts-Lideran-a-Moto'
    : '';



export class Main extends LitElement {
    static properties = {
        // Não precisamos mais de _routeView aqui, o Router cuida disso
    };

    constructor() {
        super();

        //Evento do Logger

        // 2. Evento para erros gerais de execução (JS síncrono e falhas em DOM)
        window.addEventListener('error', async (event) => {

            if (event.message?.includes('ResizeObserver')) {
                return;
            }

            const mensagem = event.error?.message || event.message || 'Erro sem mensagem';
            const stack = event.error?.stack || null;
            await registrarLog({
                tipo: 'ERRO_EXECUCAO_GERAL',
                mensagem: mensagem,
                fonte: event.filename,
                linha: event.lineno,
                coluna: event.colno,
                stack: stack
            });
        });



        // No JS puro, declaramos o router diretamente no 'this'
        // O primeiro argumento 'this' conecta o router ao ciclo de vida do Lit
        this._router = new Router(this, [
            {
                path: `${BASE_PATH}/`,
                render: () => html`<home-page url_config="${BASE_PATH}"></home-page>`,
            },
            {
                path: `${BASE_PATH}/addos`,
                render: () => html`<add-os></add-os>`,
            },
            {
                path: `${BASE_PATH}/gerenciar_script`,
                render: () => html`<gerenciar-script></gerenciar-script>`,
            },
            {
                path: `${BASE_PATH}/lista_os`,
                render: () => html`<page-lista-os></page-lista-os>`,
            },
            {
                path: `${BASE_PATH}/lista_troca`,
                render: () => html`<page-lista-troca></page-lista-troca>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_completa/:tipo`,
                render: (params) => html`<page-os-completa .tipo="${params.tipo}"></page-os-completa>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_completa`,
                render: () => html`<page-os-completa></page-os-completa>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_los`,
                render: () => html`<page-os-los></page-os-los>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_los/:tipo`,
                render: (params) => html`<page-os-los .tipo="${params.tipo}"></page-os-los>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_retencao`,
                render: () => html`<page-os-retencao></page-os-retencao>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_retencao/:tipo`,
                render: (params) => html`<page-os-retencao .tipo="${params.tipo}"></page-os-retencao>`,
            },

            {
                path: `${BASE_PATH}/iniciar_os_retirada/:tipo`,
                render: (params) => html`<page-os-retirada .tipo="${params.tipo}"></page-os-retirada>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_retirada`,
                render: () => html`<page-os-retirada></page-os-retirada>`,
            },

            {
                path: `${BASE_PATH}/iniciar_os_chip/:tipo`,
                render: (params) => html`<page-os-chip .tipo="${params.tipo}"></page-os-chip>`,
            },
            {
                path: `${BASE_PATH}/iniciar_os_chip`,
                render: () => html`<page-os-chip></page-os-chip>`,
            },
            {
                path: `${BASE_PATH}/relatorio_os`,
                render: () => html`<page-relatorio></page-relatorio>`,
            },
            {
                path: `${BASE_PATH}/configuracoes`,
                render: () => html`<page-config></page-config>`,
            },
            {
                path: `${BASE_PATH}/sobre`,
                render: () => html`<page-sobre></page-sobre>`,
            },
            {
                path: `${BASE_PATH}/lideranca`,
                render: () => html`<page-lideranca></page-lideranca>`,
            },
            {
                path: `${BASE_PATH}/treinamento`,
                render: () => html`<page-treinamento></page-treinamento>`,
            },
            {
                path: `${BASE_PATH}/ficha_treino`,
                render: () => html`<page-ficha-treino></page-ficha-treino>`,
            },
            //Rotas de Relatório Externo

            {
                path: `${BASE_PATH}/relatorio_externo`,
                render: () => html`<page-relatorio-externo></page-relatorio-externo>`,
            },
            {
                path: `${BASE_PATH}/formulario_cliente_sem_contato`,
                render: () => html`<page-formulario-sem-contato></page-relatorio-externo>`,
            },
            {
                path: `${BASE_PATH}/formulario_atraso_rota`,
                render: () => html`<page-formulario-atraso-rota></page-formulario-atraso-rota>`,
            },
            {
                path: `${BASE_PATH}/formulario_hora_extra`,
                render: () => html`<page-formulario-hora-extra></page-formulario-hora_extra>`,
            },
            {
                path: `${BASE_PATH}/formulario_imprevisto_rota`,
                render: () => html`<page-formulario-imprevisto-rota></page-formulario-imprevisto-rota>`,
            },
            {
                path: `${BASE_PATH}/formulario_desvio_rota`,
                render: () => html`<page-formulario-desvio-rota></page-formulario-desvio-rota>`,
            },
            {
                path: `${BASE_PATH}/formulario_reajuste_ponto`,
                render: () => html`<page-formulario-reajuste-ponto></page-formulario-reajuste-ponto>`,
            },
            {
                path: `${BASE_PATH}/formulario_chuva`,
                render: () => html`<page-formulario-chuva></page-formulario-chuva>`,
            },
            {
                path: `${BASE_PATH}/lista_relatorios`,
                render: () => html`<page-lista-relatorio></page-lista-relatorio>`,
            },


            {
                path: '/perfil/:name',
                // Os parâmetros da URL chegam como um objeto no primeiro argumento
                render: (params) => html`<h2>👤 Usuário: ${params.name}</h2>`,
            },
            {
                // Rota de "Catch-all" para erro 404
                path: `${BASE_PATH}/*`,
                render: () => html`<erro-404></erro-404>`,
            }





        ]);
    }

    static styles = [
        // Transformamos o CSS importado em um objeto que o Lit entende
        css`
        /* Estilo padrão: Celulares e telas pequenas */
        .meu-container {
          width: 100%;
          margin-left: auto;
          margin-right: auto;
          box-sizing: border-box; /* Garante que o padding não quebre o tamanho de 100% */
        }

        /* Telas grandes: Desktops (a partir de 1024px de largura) */
        @media (min-width: 1024px) {
          .meu-container {
            max-width: 50%;
            padding-left: 0;  /* Opcional: remove o espaçamento extra no desktop */
            padding-right: 0;
          }
        }
      `
    ];


    render() {
        return html`
        <componente-notificacao></componente-notificacao>
        <componente-pin></componente-pin>
        <main class="meu-container">
            ${this._router.outlet()}
        </main>
    `;
    }
}

customElements.define('main-element', Main);


import Controller_Ficha_RPC from './controller/registro_performance_campo/Controller_Ficha_RPC';


const FICHA = new Controller_Ficha_RPC();

FICHA.SET_id();
FICHA.SET_nome("Raphael dos Anjos");


// Faz a requisição da imagem local
const resposta = await fetch("/image1.webp");

// Transforma a resposta em um Blob
const blobDaImagem = await resposta.blob();

FICHA.SET_perfil(blobDaImagem);

FICHA.SET_cargo_atual("Técnico de Suporte Externo I");
FICHA.SET_data_admissao("10/05/2024");
FICHA.SET_resumo_perfil("At aliquip in kasd amet volutpat eos sadipscing no sit justo vulputate. Ipsum rebum dolore ut amet accumsan dolor rebum amet sit. Et ipsum augue consectetuer velit elitr et nonumy amet vulputate.");

// Testando a intancia de historico de upgrade
await FICHA.historico_upgrade.SET_historico({
    data: "03/12/2024",
    cargo: "Técnico de Suporte Externo II",
    categoria: "Dissídio",
})
await FICHA.historico_upgrade.SET_historico({
    data: "10/07/2025",
    cargo: "Técnico de Suporte Externo III (Sênior)",
    categoria: "Mérito",
})
await FICHA.historico_upgrade.SET_historico({
    data: "03/12/2026",
    cargo: "Líder de Campo – Suporte Externo",
    categoria: "Mérito",
})

// Testando performance em campo

await FICHA.indicadores_performance.SET_quantidade_os({
    ano: 2026,
    mes: 11,
    qtd: 160,
    relatorio: "O cara trabalhou bem esse ano, vagabundo brabo!",
})
await FICHA.indicadores_performance.SET_quantidade_os({
    ano: 2026,
    mes: 12,
    qtd: 160,
    relatorio: "O cara trabalhou bem esse ano, vagabundo brabo!",
})
await FICHA.indicadores_performance.SET_quantidade_os({
    ano: 2027,
    mes: 1,
    qtd: 160,
    relatorio: "O cara trabalhou bem esse ano, vagabundo brabo!",
})


await FICHA.indicadores_performance.SET_media_diaria_os({
    ano: 2026,
    mes: 12,
    media: 6.4,
    relatorio: "Dentro do padrão esperado pelo técnico",
})

await FICHA.indicadores_performance.SET_media_diaria_os({
    ano: 2026,
    mes: 11,
    media: 8,
    relatorio: "Dentro do padrão esperado pelo técnico",
})

await FICHA.indicadores_performance.SET_media_diaria_os({
    ano: 2026,
    mes: 5,
    media: 4,
    relatorio: "Dentro do padrão esperado pelo técnico",
})

await FICHA.indicadores_performance.SET_reincidencia({
    ano: 2026,
    mes: 12,
    qtd_reincidencia: 2,
    relatorio: "Técnico acabou obtendo duas reincidências por falha técnica em seu registro",
})

await FICHA.indicadores_performance.SET_reincidencia({
    ano: 2026,
    mes: 11,
    qtd_reincidencia: 1,
    relatorio: "Técnico acabou obtendo 1 reincidências por falha técnica em seu registro",
})

await FICHA.indicadores_performance.SET_reincidencia({
    ano: 2026,
    mes: 6,
    qtd_reincidencia: 1,
    relatorio: `Ut diam nulla facilisis esse nam kasd voluptua. Elitr invidunt est ea duo magna at lorem magna voluptua minim vero tincidunt amet laoreet autem facilisis takimata. Vel duo dolore vero at molestie consetetur sit ex sadipscing diam diam lobortis dolor kasd facilisis in sanctus sadipscing et ut elitr lorem sea. Invidunt volutpat nonumy nonumy justo odio lorem lorem sadipscing elitr invidunt sit aliquyam stet clita dolore amet nulla lorem eirmod. Ea et dolor no sit ut feugiat gubergren autem sed. Molestie sit vero magna vel no vero kasd dolore veniam stet lorem rebum lorem nulla in. 

Ut diam nulla facilisis esse nam kasd voluptua. Elitr invidunt est ea duo magna at lorem magna voluptua minim vero tincidunt amet laoreet autem facilisis takimata. Vel duo dolore vero at molestie consetetur sit ex sadipscing diam diam lobortis dolor kasd facilisis in sanctus sadipscing et ut elitr lorem sea. Invidunt volutpat nonumy nonumy justo odio lorem lorem sadipscing elitr invidunt sit aliquyam stet clita dolore amet nulla lorem eirmod. Ea et dolor no sit ut feugiat gubergren autem sed. Molestie sit vero magna vel no vero kasd dolore veniam stet lorem rebum lorem nulla in. 
`,
})

await FICHA.indicadores_performance.SET_ofensores({
    ano: 2026,
    mes: 11,
    qtd_ofensores: 1,
    relatorio: "Técnico acabou obtendo 1 ofensor por falha técnica em seu registro",
})
await FICHA.indicadores_performance.SET_ofensores({
    ano: 2026,
    mes: 12,
    qtd_ofensores: 1,
    relatorio: "Técnico acabou obtendo 1 ofensor por falha técnica em seu registro",
})

await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 5,
    CI: "55258",
    relatorio: "O técnico acabou levando uma advertência porquer é vacilão",
})

await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 5,
    CI: "114587",
    relatorio: "O técnico acabou levando mais uma advertência porquer é vacilão no mesmo mÊs",
})

await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 12,
    CI: "114587",
    relatorio: "O técnico acabou levando mais uma advertência porquer é vacilão no mesmo mÊs",
})

await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 12,
    CI: "114587",
    relatorio: "O técnico acabou levando mais uma advertência porquer é vacilão no mesmo mÊs",
})

await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 12,
    CI: "114587",
    relatorio: `
Ut diam nulla facilisis esse nam kasd voluptua. Elitr invidunt est ea duo magna at lorem magna voluptua minim vero tincidunt amet laoreet autem facilisis takimata. Vel duo dolore vero at molestie consetetur sit ex sadipscing diam diam lobortis dolor kasd facilisis in sanctus sadipscing et ut elitr lorem sea. Invidunt volutpat nonumy nonumy justo odio lorem lorem sadipscing elitr invidunt sit aliquyam stet clita dolore amet nulla lorem eirmod. Ea et dolor no sit ut feugiat gubergren autem sed. Molestie sit vero magna vel no vero kasd dolore veniam stet lorem rebum lorem nulla in. 

Ut diam nulla facilisis esse nam kasd voluptua. Elitr invidunt est ea duo magna at lorem magna voluptua minim vero tincidunt amet laoreet autem facilisis takimata. Vel duo dolore vero at molestie consetetur sit ex sadipscing diam diam lobortis dolor kasd facilisis in sanctus sadipscing et ut elitr lorem sea. Invidunt volutpat nonumy nonumy justo odio lorem lorem sadipscing elitr invidunt sit aliquyam stet clita dolore amet nulla lorem eirmod. Ea et dolor no sit ut feugiat gubergren autem sed. Molestie sit vero magna vel no vero kasd dolore veniam stet lorem rebum lorem nulla in. 
`,
})


await FICHA.indicadores_performance.SET_advertencias({
    ano: 2026,
    mes: 12,
    CI: "114587",
    relatorio: "O técnico acabou levando mais uma advertência porquer é vacilão no mesmo mÊs",
})

await FICHA.indicadores_performance.SET_tmr({
    ano: 2026,
    mes: 11,
    tmr_pj: "01:55:10",
    tmr_pf: "02:10:00",
    relatorio: "Teste",
})

await FICHA.indicadores_performance.SET_tmr({
    ano: 2026,
    mes: 12,
    tmr_pj: "02:10:00",
    tmr_pf: "01:55:10",
    relatorio: "Teste",
})
await FICHA.indicadores_performance.SET_tmr({
    ano: 2027,
    mes: 12,
    tmr_pj: "02:10:00",
    tmr_pf: "01:55:10",
    relatorio: "Teste",
})
await FICHA.indicadores_performance.SET_tmr({
    ano: 2028,
    mes: 12,
    tmr_pj: "01:10:00",
    tmr_pf: "01:55:10",
    relatorio: "Teste",
})


//Testando o Gestão de Ativos e Segunrança:

await FICHA.gestao_ativos_seguranca.SET_multas({
    ano:"2025",
    mes:"12",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.SET_multas({
    ano:"2025",
    mes:"11",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.SET_multas({
    ano:"2025",
    mes:"11",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.EDIT_multas(0,{
    ano:"2026",
    mes:"12",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.SET_sinitros({
    ano:"2026",
    mes:"12",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.SET_ativos({
    ano:"2025",
    mes:"12",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

await FICHA.gestao_ativos_seguranca.SET_ferramental({
    ano:"2024",
    mes:"5",
    CI:"55417",
    relatorio:"Teste de relatorio para Registro",
})

//Verificando Softskill

await FICHA.softskills.elevar_nivel_softskill(0, "Elevando Nível")
await FICHA.softskills.elevar_nivel_softskill(0, "Elevando Nível")
await FICHA.softskills.elevar_nivel_softskill(0, "Elevando Nível")
await FICHA.softskills.reduzir_nivel_softskill(0, "Elevando Nível")

//Verificando Habilidades Técnicas.

await FICHA.habilidades_tecnicas.justificar_nao_ensinado(0, "Teste")
await FICHA.habilidades_tecnicas.justificar_teorico(1, "Teste")
await FICHA.habilidades_tecnicas.justificar_pratico(2, "Teste")

//Capacitação 

await FICHA.capacitacao.Concluir_Capacitacao(0, "RElatório de Conclusão")
await FICHA.capacitacao.Adicionar_Nova_Capacitacao({
        nome: "Elétrica Predial Nv2", 
        data: "2026-11-07",
        relatorio: "Relatorio aleatório da capacitação!",
        codigo_ci: "14452",
        categoria: "Capacitação",
        plataforma: "Senai",
        local_treino: "Senai Santos",
        nota: 0,})

//console.log(FICHA.Exportar_Objeto());
//console.log(await FICHA.Exportar_MD());




