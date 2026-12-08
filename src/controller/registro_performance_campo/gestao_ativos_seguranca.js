import { Capturar_Usuario } from "../cadastrar_usuario";
import { Formatar_Relatorios_MD } from "../utils_formatar_relatorio_md";

export default class gestao_ativos_seguranca {
    constructor({ onAlteracao }) {
        this.onAlteracao = onAlteracao || null;
        this.multas = []
        this.sinitros = []
        this.ativos = []
        this.ferramental = []
    }

    //Gets e Sets

    GET_multas = () => {
        return this.multas;
    }
    GET_sinitros = () => {
        return this.sinitros;
    }
    GET_ativos = () => {
        return this.ativos;
    }
    GET_ferramental = () => {
        return this.ferramental;
    }

    SET_multas = async (Valor) => {

        this.multas.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        })

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'MULTAS',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou nova multa ao histórico',
            detalhe: `Adicionado novo registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    SET_sinitros = async (Valor) => {

        this.sinitros.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        })

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'SINISTRO',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou novo sinistro ao histórico',
            detalhe: `Adicionado novo registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    SET_ativos = async (Valor) => {

        this.ativos.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        })

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'ATIVOS',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou observação de ativos',
            detalhe: `Adicionado novo registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    SET_ferramental = async (Valor) => {

        this.ferramental.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        })

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'FERRAMENTAL',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou nova observação de ferramental',
            detalhe: `Adicionado novo registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }

    EDIT_multas = async (Indice, Valor) => {
        let indice = parseInt(Indice);

        this.multas[indice] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        }

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'MULTAS',
            operador: await Capturar_Usuario(),
            acao: 'Editou multa do histórico',
            detalhe: `Editou o registro registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    EDIT_sinitros = async (Indice, Valor) => {
        let indice = parseInt(Indice);

        this.sinitros[indice] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        }

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'SINISTRO',
            operador: await Capturar_Usuario(),
            acao: 'Editou sinistro do histórico',
            detalhe: `Editou o registro registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    EDIT_ativos = async (Indice, Valor) => {
        let indice = parseInt(Indice);

        this.ativos[indice] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        }

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'ATIVOS',
            operador: await Capturar_Usuario(),
            acao: 'Editou a observação de ativos',
            detalhe: `Editou o registro registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }
    EDIT_ferramental = async (Indice, Valor) => {
        let indice = parseInt(Indice);
        this
            .ferramental[indice] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        }

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'FERRAMENTAL',
            operador: await Capturar_Usuario(),
            acao: 'Editou observação de ferramental',
            detalhe: `Editou o registro com Comunicado Interno (CI) nº: ${Valor.CI}`,
        })
    }

    DELETE_multas = async (Indice) => {
        const INDICE = parseInt(Indice);
        const CI_registro = this.multas[INDICE].CI
        this.multas.splice(INDICE, 1)

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'MULTAS',
            operador: await Capturar_Usuario(),
            acao: 'Deletar',
            detalhe: `Deletou o registro com Comunicado Interno (CI) nº: ${CI_registro}`,
        })
    }
    DELETE_sinitros = async (Indice) => {
        const INDICE = parseInt(Indice);
        const CI_registro = this.sinitros[INDICE].CI
        this.sinitros.splice(INDICE, 1)

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'SINISTRO',
            operador: await Capturar_Usuario(),
            acao: 'Deletar',
            detalhe: `Deletou o registro com Comunicado Interno (CI) nº: ${CI_registro}`,
        })
    }
    DELETE_ativos = async (Indice) => {
        const INDICE = parseInt(Indice);
        const CI_registro = this.ativos[INDICE].CI
        this.ativos.splice(INDICE, 1)

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'ATIVOS',
            operador: await Capturar_Usuario(),
            acao: 'Deletar',
            detalhe: `Deletou o registro com Comunicado Interno (CI) nº: ${CI_registro}`,
        })
    }
    DELETE_ferramental = async (Indice) => {
        const INDICE = parseInt(Indice);
        const CI_registro = this.ferramental[INDICE].CI
        this.ferramental.splice(INDICE, 1)

        // Registrando o evento em log
        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'FERRAMENTAL',
            operador: await Capturar_Usuario(),
            acao: 'Deletar',
            detalhe: `Deletou o com Comunicado Interno (CI) nº: ${CI_registro}`,
        })
    }

    //Métodos da Classe

    Exportar_MD = () => {
        let Script = "## Indicadores de Gestão de Ativos e Segurança\n\n"

        //Validamos se tem Multas e Sinistros registradas:
        let sinistro = this.GET_sinitros().length;
        let multas = this.GET_multas().length;

        if (sinistro > 0 || multas > 0) {
            Script += `> [!danger] O Técnico possui ao todo ${multas} Multa's e ${sinistro} Sinistro's!\n`
        }

        const DATA_ESTRUTURADA = this.Estruturar_Data();

        for (let ano in DATA_ESTRUTURADA) {
            Script += `### Histórico de ${ano}\n`;

            Script += "| Mês | Multas/Infrações | Sinistros | Ativos | Ferramental |\n";
            Script += "|:---:|:----------------:|:---------:|:------:|:-----------:|\n";

            let Estrutura_TMR = '';

            for (let mes in DATA_ESTRUTURADA[ano]) {
                const Mes = this.Retornar_Abreviacao_mes(mes);
                const multas = DATA_ESTRUTURADA[ano][mes]['multas'] ?? 0;
                const sinitros = DATA_ESTRUTURADA[ano][mes]['sinitros'] ?? 0;
                const ativos = DATA_ESTRUTURADA[ano][mes]['ativos'] ?? 0;
                const ferramental = DATA_ESTRUTURADA[ano][mes]['ferramental'] ?? 0;

                Script += `| **${Mes}** | ${multas} | ${sinitros} | ${ativos} | ${ferramental} |\n`;

            }


        }

        Script += "### Relatórios de Gestão\n\n";

        const DATA_RELATORIOS = this.Estruturar_Relatorios();

        for (let ano in DATA_RELATORIOS) {
            for (let mes in DATA_RELATORIOS[ano]) {
                const MES_FORMATADO = this.Retornar_Abreviacao_mes(mes);

                Script += `> [!warning] Alerta de Gestão de Ativos e Segurança (${MES_FORMATADO}/${ano})\n`

                const multas = DATA_RELATORIOS[ano][mes]["multas"]
                const sinitros = DATA_RELATORIOS[ano][mes]["sinitros"]
                const ativos = DATA_RELATORIOS[ano][mes]["ativos"]
                const ferramental = DATA_RELATORIOS[ano][mes]["ferramental"]
                
                if(multas){
                    
                    Script += `> **Multas**:\n`
                    multas.map(item => {
                        let relato_formatado = Formatar_Relatorios_MD(item.relatorio).map(relatorio =>`> \t${relatorio}\n`) ?? [];
                        Script += `> - *CI: ${item.CI}*\n ${relato_formatado.join("")}`
                    })
                    Script += "> \n"
                    
                }

                if(sinitros){
                    
                    Script += `> **Sinistros**:\n`
                    sinitros.map(item => {
                        let relato_formatado = Formatar_Relatorios_MD(item.relatorio).map(relatorio =>`> \t${relatorio}\n`) ?? [];
                        Script += `> - *CI: ${item.CI}*\n ${relato_formatado.join("")}`
                    })
                    Script += "> \n"
                    
                }

                if(ativos){
                    
                    Script += `> **Ativos**:\n`
                    ativos.map(item => {
                        let relato_formatado = Formatar_Relatorios_MD(item.relatorio).map(relatorio =>`> \t${relatorio}\n`) ?? [];
                        Script += `> - *CI: ${item.CI}*\n ${relato_formatado.join("")}`
                    })
                    Script += "> \n"
                    
                }

                if(ferramental){
                    
                    Script += `> **Ferramental**:\n`
                    ferramental.map(item => {
                        let relato_formatado = Formatar_Relatorios_MD(item.relatorio).map(relatorio =>`> \t${relatorio}\n`) ?? [];
                        Script += `> - *CI: ${item.CI}*\n ${relato_formatado.join("")}`
                    })
                    Script += "> \n"
                    
                }
               
                Script += '\n';

            }

        }

        return Script;
    }

    Exportar_Objeto = () => {
        return {
            multas: this.multas,
            sinitros: this.sinitros,
            ativos: this.ativos,
            ferramental: this.ferramental,
        }
    }

    Importar_Objeto = (Data) => {
        this.multas = Data.multas;
        this.sinitros = Data.sinitros;
        this.ativos = Data.ativos;
        this.ferramental = Data.ferramental;
    }

    //Gerar a estrutura de dados para o Render do MD:

    Estruturar_Data = () => {

        const DATA_ESTRUTURA = {}

        if (this.multas && this.multas.length !== 0) {
            this.multas.forEach(item => {
                // Pega o valor atual (se não existir, assume 0)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};
                const multasAtuais = mesAtual.multas || 0;

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "multas": multasAtuais + 1 // Soma +1 a cada ocorrência
                    }
                };
            });
        }

        if (this.sinitros && this.sinitros.length !== 0) {
            this.sinitros.forEach(item => {
                // Pega o valor atual (se não existir, assume 0)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};
                const sinistroAtuais = mesAtual.sinitros || 0;

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "sinitros": sinistroAtuais + 1 // Soma +1 a cada ocorrência
                    }
                };
            });
        }

        if (this.ativos && this.ativos.length !== 0) {
            this.ativos.forEach(item => {
                // Pega o valor atual (se não existir, assume 0)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};
                const ativosAtuais = mesAtual.ativos || 0;

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "ativos": ativosAtuais + 1 // Soma +1 a cada ocorrência
                    }
                };
            });
        }

        if (this.ferramental && this.ferramental.length !== 0) {
            this.ferramental.forEach(item => {
                // Pega o valor atual (se não existir, assume 0)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};
                const ferramentalAtuais = mesAtual.ferramental || 0;

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "ferramental": ferramentalAtuais + 1 // Soma +1 a cada ocorrência
                    }
                };
            });
        }


        return DATA_ESTRUTURA;
    }

    Estruturar_Relatorios = () => {
        const DATA_ESTRUTURA = {}

        if (this.multas && this.multas.length !== 0) {
            this.multas.forEach(item => {
                // Pega o valor atual do mês (se não existir, inicia como objeto vazio)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};

                // Pega o array atual daquele mês (se não existir, inicia um array vazio)
                const MultasAtuais = mesAtual.multas || [];

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "multas": [
                            ...MultasAtuais, // Mantém os dados já adicionadas anteriormente no mês
                            {
                                CI: item.CI,
                                relatorio: item.relatorio
                            } // Adiciona o novo objeto com CI e relatorio
                        ]
                    }
                };
            });
        }

        if (this.sinitros && this.sinitros.length !== 0) {
            this.sinitros.forEach(item => {
                // Pega o valor atual do mês (se não existir, inicia como objeto vazio)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};

                // Pega o array atual daquele mês (se não existir, inicia um array vazio)
                const sinitrosAtuais = mesAtual.sinitros || [];

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "sinitros": [
                            ...sinitrosAtuais, // Mantém os dados já adicionadas anteriormente no mês
                            {
                                CI: item.CI,
                                relatorio: item.relatorio
                            } // Adiciona o novo objeto com CI e relatorio
                        ]
                    }
                };
            });
        }

        if (this.ativos && this.ativos.length !== 0) {
            this.ativos.forEach(item => {
                // Pega o valor atual do mês (se não existir, inicia como objeto vazio)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};

                // Pega o array atual daquele mês (se não existir, inicia um array vazio)
                const ativosAtuais = mesAtual.ativos || [];

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "ativos": [
                            ...ativosAtuais, // Mantém os dados já adicionadas anteriormente no mês
                            {
                                CI: item.CI,
                                relatorio: item.relatorio
                            } // Adiciona o novo objeto com CI e relatorio
                        ]
                    }
                };
            });
        }

        if (this.ferramental && this.ferramental.length !== 0) {
            this.ferramental.forEach(item => {
                // Pega o valor atual do mês (se não existir, inicia como objeto vazio)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};

                // Pega o array atual daquele mês (se não existir, inicia um array vazio)
                const ferramentalAtual = mesAtual.ferramental || [];

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "ferramental": [
                            ...ferramentalAtual, // Mantém os dados já adicionadas anteriormente no mês
                            {
                                CI: item.CI,
                                relatorio: item.relatorio
                            } // Adiciona o novo objeto com CI e relatorio
                        ]
                    }
                };
            });
        }

        return DATA_ESTRUTURA;
    }

    //Formatação mensal

    Retornar_Abreviacao_mes = (mes) => {
        // Criamos uma data/ano genérica apenas para usar o mês
        // A Temporal.PlainDate precisa de ano, mês e dia. Usamos o ano 2026.
        const data = Temporal.PlainDate.from({ year: 2026, month: mes, day: 1 });

        // Formatamos para pegar a abreviação do mês ('short')
        const abreviacao = data.toLocaleString('pt-BR', { month: 'long' });
        return abreviacao;
    }

}