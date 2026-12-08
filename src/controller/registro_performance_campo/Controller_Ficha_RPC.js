
import { v4 as uuidv4 } from "uuid";
import historico_upgrade from "./historico_upgrade";
import indicadores_performance from "./indicadores_performance";
import gestao_ativos_seguranca from "./gestao_ativos_seguranca";
import softskills from "../ficha_treino/Controller_Soft_Skills";
import Habilidades_Tecnicas_Ficha from "../ficha_treino/Controller_Habilidades_Tecnicas";
import Capacitacao from "../ficha_treino/Controller_Capacitacao";
import historico_geral from "./historico_geral";

export default class Controller_Ficha_RPC {
    constructor(parameters) {
        this.id = null;
        this.logs = [];
        this.nome = null;
        this.perfil = null;
        this.cargo_atual = null;
        this.data_admissao = null;
        this.resumo_perfil = null;
        this.historico_upgrade = new historico_upgrade({onAlteracao:this.SET_logs, atualizar_cargo:this.SET_cargo_atual});
        this.indicadores_performance = new indicadores_performance({onAlteracao:this.SET_logs});
        this.gestao_ativos_seguranca = new gestao_ativos_seguranca({onAlteracao:this.SET_logs});
        this.softskills = new softskills({limite_nivel:5, onAlteracao:this.SET_logs});
        this.softskills.inicializar_softskills();

        this.habilidades_tecnicas = new Habilidades_Tecnicas_Ficha({onAlteracao:this.SET_logs});
        this.habilidades_tecnicas.inicializar();

        this.capacitacao = new Capacitacao({onAlteracao:this.SET_logs});
        this.capacitacao.inicializar();

        this.historico_geral = new historico_geral({onAlteracao:this.SET_logs});
    }

    //Gets e Sets

    GET_id = () => {
        return this.id;
    }

    GET_nome = () => {
        return this.nome;
    }

    GET_perfil = () => {
        return this.perfil;
    }

    GET_cargo_atual = () => {
        return this.cargo_atual;
    }

    GET_data_admissao = () => {
        return this.data_admissao;
    }

    GET_resumo_perfil = () => {
        return this.resumo_perfil;
    }

    GET_logs = () => {
        return this.logs;
    }

    SET_id = () => {
        this.id = uuidv4();
    }

    SET_nome = (Valor) => {
        this.nome = Valor
    }

    SET_perfil = (Valor) => {
        this.perfil = Valor
    }

    SET_cargo_atual = (Valor) => {
        this.cargo_atual = Valor
    }

    SET_data_admissao = (Valor) => {
        this.data_admissao = Valor
    }

    SET_resumo_perfil = (Valor) => {
        this.resumo_perfil = Valor
    }

    SET_logs = (Valor) => {

        this.logs.push({
            timestamp: Valor.timestamp,
            modulo: Valor.modulo,
            operador: Valor.operador,
            acao: Valor.acao,
            detalhe: Valor.detalhe,
        })

        //Exemplo de Registro:
        // {
        //     timestamp: "2026-06-05T14:32:10.000Z", // Data ISO para ordenação fácil
        //     modulo: "MULTAS",                      // De onde veio a alteração
        //     operador: "Carlos Silva",              // Quem fez
        //     acao: "ADICIONAR",                     // O tipo de ação (CRIAR, EDITAR, EXCLUIR)
        //     detalhes: "Adicionou multa #402"       // Descrição legível
        // }
        //Exemplo de Retorno:
        //[2026-06-05 14:32:10] [MULTAS] (Carlos Silva) - Adicionou nova multa (ID: #402) - Infração por excesso de velocidade.
    }

    //Métodos da Classe

    Salvar_BD = () => {

    }

    Editar_BD = () => {

    }

    Carregadr_BD = (ID) => {

    }

    Excluir_BD = () => {

    }

    Exportar_MD = async () => {
        let Scripts = "# Registro de Performance em Campo\n";

        //Estruturando o Header
        Scripts += `## ${this.GET_nome()}\n\n`;

        Scripts += `> [!quote] Registro Técnico: ${this.GET_id()}\n`

        Scripts += `
\`\`\`\`col
\`\`\`col-md
flexGrow=2
===
- **Cargo Atual**: ${this.GET_cargo_atual()}\n
- **Data de Admissão**: ${this.GET_data_admissao()}\n
${this.historico_upgrade.Exportar_MD()}
\`\`\`
\`\`\`col-md
flexGrow=1
===
![Foto do Técnico](${await this.exportar_perfil_base64()})
\`\`\`
\`\`\`\`
`
        // Resumo do Perfil
        Scripts += `\n> [!tip] 📋 Resumo de Perfil\n> ${this.GET_resumo_perfil()}\n`

        Scripts += "## Status de Elegibilidade para Upgrade\n\n";
        Scripts += "> [!quote] Critérios Base (ISO 9001)\n";
        Scripts += "> - [ ] **Tempo de Casa**: Maior que 12 meses.\n";
        Scripts += "> - [ ] **Capacitação**: Trilhas Fiberschool concluídas.\n";
        Scripts += `> - [${this.indicadores_performance.GET_advertencias().length > 0? " ":"X"}] **Conduta**: Sem advertências no histórico\n`;
        Scripts += "> - [ ] **Frota**: Sem Sinistros/multas no último ano\n";


        //Indicadores de Performance

        Scripts += this.indicadores_performance.Exportar_MD();

        //Indicadores de Ativos e Segurança

        Scripts += this.gestao_ativos_seguranca.Exportar_MD();

        //SoftSkills

        Scripts += this.softskills.exportar_relatorio_MD();

        //Habilidades Técnicas

        Scripts += this.habilidades_tecnicas.exportar_relatorio_MD();

        //Capacitações 

        Scripts += this.capacitacao.Exportar_Relatorio_MD_Fiberschool();

        //Histórico Geral

        Scripts += this.historico_geral.Exportar_MD();

        return Scripts;
    }

    Exportar_Objeto = () => {
        return {
            id: this.id,
            nome: this.nome,
            perfil: this.perfil,
            cargo_atual: this.cargo_atual,
            data_admissao: this.data_admissao,
            historico_upgrade: this.historico_upgrade.Exportar_Objeto(),
            resumo_perfil: this.resumo_perfil,
            indicadores_performance: this.indicadores_performance.Exportar_Objeto(),
            gestao_ativos_seguranca: this.gestao_ativos_seguranca.Exportar_Objeto(),
            softskills: this.softskills.Exportar_Objeto(),
            habilidades_tecnicas: this.habilidades_tecnicas.Exportar_Objeto(),
            capacitacao: this.capacitacao.Exportar_Objeto(),
            historico_geral: this.historico_geral.Exportar_MD(),
            logs: this.logs,
        }
    }

    Importar_Objeto = (Data) => {
        this.id = Data.id
        this.nome = Data.nome
        this.perfil = Data.perfil
        this.cargo_atual = Data.cargo_atual
        this.data_admissao = Data.data_admissao
        this.historico_upgrade.Importar_Objeto(Data.historico_upgrade)
        this.resumo_perfil = Data.resumo_perfil
        this.indicadores_performance.Importar_Objeto(Data.indicadores_performance)
        this.gestao_ativos_seguranca.Importar_Objeto(Data.gestao_ativos_seguranca)
        this.softskills.Importar_Objeto(Data.softskills)
        this.habilidades_tecnicas.Importar_Objeto(Data.habilidades_tecnicas)
        this.capacitacao.Importar_Objeto(Data.capacitacao)
        this.historico_geral.Importar_Objeto(Data.historico_geral)
        this.logs = Data.logs

    }

    Exportar_Objeto_Json = () => {
        return {

        }
    }

    Importar_Objeto_Json = () => {

    }

    //Métodos utilitários da Classe

    blobParaBase64 = (blob) => {
        return new Promise((resolve, reject) => {
            // Cria o leitor de arquivos do navegador
            const reader = new FileReader();

            // Disparado quando a leitura termina com sucesso
            reader.onloadend = () => {
                resolve(reader.result); // Retorna a string Base64 (ex: "data:image/webp;base64,...")
            };

            // Disparado caso ocorra algum erro
            reader.onerror = (error) => {
                reject(error);
            };

            // Inicia a leitura do Blob transformando-o em Data URL (Base64)
            reader.readAsDataURL(blob);
        });
    }
    exportar_perfil_base64 = async () => {

        if (this.GET_perfil === null) {
            return;
        }

        let fotoBase64 = null;
        // Se existir um Blob válido, converte para Base64 antes de gerar o JSON
        if (this.GET_perfil() instanceof Blob) {
            fotoBase64 = await this.blobParaBase64(this.GET_perfil());
        }


        return fotoBase64;
    }

}