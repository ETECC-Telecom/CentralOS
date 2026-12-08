import { Capturar_Usuario } from "../cadastrar_usuario";
import { mediaEntreHorarios } from "../Calculos_Com_Horas";
import { Validar_TMR } from "../Controle_Qualidade_Atributos";
import { Validar_Media_Diaria } from "../Controle_Qualidade_Atributos";
import { Formatar_Relatorios_MD } from "../utils_formatar_relatorio_md";

export default class indicadores_performance {
    constructor({ onAlteracao }) {
        this.onAlteracao = onAlteracao || null;

        this.quantidade_os = [];
        this.media_diaria_os = [];
        this.reincidencia = [];
        this.ofensores = [];
        this.advertencias = [];
        this.tmr = [];

    }

    //Gets e Sets

    GET_quantidade_os = () => {
        return this.quantidade_os;
    }
    SET_quantidade_os = async (Valor) => {

        //Primeiro validamos se pelo menos a merda do atributo tem alguma coisa
        if (this.quantidade_os.length !== 0) {
            //Agora validamos se a data e mês já existem dentro do atributo.
            if (this.Verificar_Validacao(Valor.mes, Valor.ano, this.quantidade_os)) {
                return false;
            }
        }

        this.quantidade_os.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd: Valor.qtd,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'QUANTIDADE DE OS',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou quantidade de OS',
            detalhe: `Realizado Qtd: ${Valor.qtd} nestre Mes`,
        })      
    }
    EDIT_quantidade_os = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.quantidade_os[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd: Valor.qtd,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_quantidade_os = (Indice) => {
        const INDICE = parseInt(Indice);
        this.quantidade_os.splice(INDICE, 1)
    }


    GET_media_diaria_os = () => {
        return this.media_diaria_os;
    }
    SET_media_diaria_os = async (Valor) => {

        //Primeiro validamos se pelo menos a merda do atributo tem alguma coisa
        if (this.media_diaria_os.length !== 0) {
            //Agora validamos se a data e mês já existem dentro do atributo.
            if (this.Verificar_Validacao(Valor.mes, Valor.ano, this.media_diaria_os)) {
                return false;
            }
        }

        this.media_diaria_os.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            media: Valor.media,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'MÉDIA DIÁRIA',
            operador: await Capturar_Usuario(),
            acao: 'Adicinou a média diária de OS',
            detalhe: `Foram adicionados uma média de ${Valor.media} OS diárias`,
        })
    }
    EDIT_media_diaria_os = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.media_diaria_os[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            media: Valor.media,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_media_diaria_os = (Indice) => {
        const INDICE = parseInt(Indice);
        this.media_diaria_os.splice(INDICE, 1)
    }


    GET_reincidencia = () => {
        return this.reincidencia;
    }
    SET_reincidencia = async (Valor) => {

        //Primeiro validamos se pelo menos a merda do atributo tem alguma coisa
        if (this.reincidencia.length !== 0) {
            //Agora validamos se a data e mês já existem dentro do atributo.
            if (this.Verificar_Validacao(Valor.mes, Valor.ano, this.reincidencia)) {
                return false;
            }
        }

        this.reincidencia.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd_reincidencia: Valor.qtd_reincidencia,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'REINCIDÊNCIAS',
            operador: await Capturar_Usuario(),
            acao: 'Adicinou quantidade de Reincidências',
            detalhe: `Foram adicionados uma quantidade de ${Valor.qtd_reincidencia} OS de Reincidências`,
        })
    }
    EDIT_reincidencia = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.reincidencia[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd_reincidencia: Valor.qtd_reincidencia,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_reincidencia = (Indice) => {
        const INDICE = parseInt(Indice);
        this.reincidencia.splice(INDICE, 1)
    }

    GET_ofensores = () => {
        return this.ofensores;
    }
    SET_ofensores = async (Valor) => {

        //Primeiro validamos se pelo menos a merda do atributo tem alguma coisa
        if (this.ofensores.length !== 0) {
            //Agora validamos se a data e mês já existem dentro do atributo.
            if (this.Verificar_Validacao(Valor.mes, Valor.ano, this.ofensores)) {
                return false;
            }
        }

        this.ofensores.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd_ofensores: Valor.qtd_ofensores,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'OFENSORES',
            operador: await Capturar_Usuario(),
            acao: 'Adicinou quantidade de Ofensores',
            detalhe: `Foram adicionados uma quantidade de ${Valor.qtd_ofensores} ofensores`,
        })
    }
    EDIT_ofensores = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.ofensores[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            qtd_ofensores: Valor.qtd_ofensores,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_ofensores = (Indice) => {
        const INDICE = parseInt(Indice);
        this.ofensores.splice(INDICE, 1)
    }


    GET_advertencias = () => {
        return this.advertencias;
    }
    SET_advertencias = async (Valor) => {

        this.advertencias.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'ADVERTÊNCIAS',
            operador: await Capturar_Usuario(),
            acao: 'Adicinou uma advertência',
            detalhe: `Foi adicionados uma advertência ao tecnico de CI: ${Valor.CI}`,
        })
    }
    EDIT_advertencias = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.advertencias[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            CI: Valor.CI,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_advertencias = (Indice) => {
        const INDICE = parseInt(Indice);
        this.advertencias.splice(INDICE, 1)
    }


    GET_tmr = () => {
        return this.tmr;
    }
    SET_tmr = async (Valor) => {

        //Primeiro validamos se pelo menos a merda do atributo tem alguma coisa
        if (this.tmr.length !== 0) {
            //Agora validamos se a data e mês já existem dentro do atributo.
            if (this.Verificar_Validacao(Valor.mes, Valor.ano, this.tmr)) {
                return false;
            }
        }

        this.tmr.push({
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            tmr_pj: Valor.tmr_pj,
            tmr_pf: Valor.tmr_pf,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'TMR',
            operador: await Capturar_Usuario(),
            acao: 'Adicinou nova TMR',
            detalhe: `Foi adicionavo novos valores de TMR ao técnico.`,
        })
    }
    EDIT_tmr = (Indice, Valor) => {
        const INDICE = parseInt(Indice);
        this.tmr[INDICE] = {
            ano: parseInt(Valor.ano),
            mes: parseInt(Valor.mes),
            tmr_pj: Valor.tmr_pj,
            tmr_pf: Valor.tmr_pf,
            relatorio: Valor.relatorio,
        }
    }

    DELETE_tmr = (Indice) => {
        const INDICE = parseInt(Indice);
        this.tmr.splice(INDICE, 1)
    }

    //Métodos da Classe

    Exportar_MD = () => {
        let Script = "## Indicadores de Performance\n\n"

        //Validamos se tem advertências registradas:
        let advertencias = this.GET_advertencias().length;
        if (advertencias > 0) {
            Script += `> [!danger] O Técnico possui ao todo ${advertencias} Advertências!\n`
        }

        const DATA_ESTRUTURA = this.Estruturar_Data();

        for (let ano in DATA_ESTRUTURA) {
            Script += `### Histórico de ${ano}\n`;
            Script += "#### Produtividade\n";

            Script += "|   Mês    | Qtd. OS | Média Diária de OS | Reincidência<br>Qtd / % | Ofensores<br>Qtd / % | Advertências |\n";
            Script += "| :------: | :-----: | :----------------: | :-------------------: | :----------------: | :----------: |\n";

            let Estrutura_TMR = '';

            for (let mes in DATA_ESTRUTURA[ano]) {
                const Mes = this.Retornar_Abreviacao_mes(mes);
                const quantidade_os = DATA_ESTRUTURA[ano][mes]['quantidade_os'] ?? 0;
                const media_diaria_os = DATA_ESTRUTURA[ano][mes]['media_diaria_os'] ?? 0;
                const media_diaria_validada = Validar_Media_Diaria(media_diaria_os);
                const reincidencia = DATA_ESTRUTURA[ano][mes]['reincidencia'] ?? 0;
                const ofensores = DATA_ESTRUTURA[ano][mes]['ofensores'] ?? 0;
                const advertencias = DATA_ESTRUTURA[ano][mes]['advertencias'] ?? 0;

                const tmr_pf = DATA_ESTRUTURA[ano][mes]['tmr_pf'] ?? "00:00:00";
                const tmr_pj = DATA_ESTRUTURA[ano][mes]['tmr_pj'] ?? "00:00:00";
                const tmr_media = mediaEntreHorarios(tmr_pf, tmr_pj)

                const tmr_pf_formatada = Validar_TMR(tmr_pf) === true ? `~={red}${tmr_pf}=~` : `~={green}${tmr_pf}=~`
                const tmr_pj_formatada = Validar_TMR(tmr_pj) === true ? `~={red}${tmr_pj}=~` : `~={green}${tmr_pj}=~`
                const tmr_media_formatada = Validar_TMR(tmr_pj) === true ? `~={red}${tmr_media}=~` : `~={green}${tmr_media}=~`

                const media_diaria_os_formatada = media_diaria_validada === 0 ? `~={blue}${media_diaria_os}=~` : media_diaria_validada === 1 ? `~={green}${media_diaria_os}=~` : `~={red}${media_diaria_os}=~`

                //Aproveitamos para deixar a percentagem:
                const porcentagem_reincidencia = (quantidade_os * reincidencia) / 100;
                const porcentagem_ofensores = (quantidade_os * ofensores) / 100;

                Script += `| **${Mes}** | ${quantidade_os} | ${media_diaria_os_formatada} | ${reincidencia} / ${porcentagem_reincidencia}%| ${ofensores} / ${porcentagem_ofensores}%| ${advertencias} |\n`;

                Estrutura_TMR += `| **${Mes}** | ${tmr_pf_formatada} | ${tmr_pj_formatada} | ${tmr_media_formatada} |\n`

             


            }
            // quantidade_os
            // media_diaria_os
            // reincidencia
            // ofensores
            // advertencias
            // tmr
            Script += "#### Tempo Médio de Resolução (TMR)\n";

            Script += "|   Mês    | TMR PJ | TMR PF | Média |\n"
            Script += "| :------: | :----: | ------ | ----- |\n"
            Script += Estrutura_TMR;


        }

        
        Script += "### Relatórios de Qualidade\n\n";
        const DATA_RELATORIOS = this.Estruturar_Relatorios();

        for (let ano in DATA_RELATORIOS){
            for (let mes in DATA_RELATORIOS[ano]){
                const MES_FORMATADO = this.Retornar_Abreviacao_mes(mes);

                Script += `> [!warning] Alerta de Qualidade (${MES_FORMATADO}/${ano})\n`

                const quantidade_os = DATA_RELATORIOS[ano][mes]["quantidade_os"]
                const media_diaria_os = DATA_RELATORIOS[ano][mes]["media_diaria_os"]
                const reincidencia = DATA_RELATORIOS[ano][mes]["reincidencia"]
                const ofensores = DATA_RELATORIOS[ano][mes]["ofensores"]
                const advertencias = DATA_RELATORIOS[ano][mes]["advertencias"]
                const tmr = DATA_RELATORIOS[ano][mes]["tmr"]

                if(quantidade_os){
                    
                    Script += `> **Quantidade de Ordens de Serviço**:\n`
                    const RELATORIOS = Formatar_Relatorios_MD(quantidade_os) || ['Nenhum Registro Identificado!']
                    RELATORIOS.map(paragrafo => Script += `> ${paragrafo}\n`);
                }
                if(media_diaria_os){
                    
                    Script += `> **Média Diária de OS**:\n`
                    const RELATORIOS = Formatar_Relatorios_MD(media_diaria_os) || ['Nenhum Registro Identificado!']
                    RELATORIOS.map(paragrafo => Script += `> ${paragrafo}\n`);
                    
                }
                if(reincidencia){
                    
                    Script += `> **Reincidências**:\n`
                    const RELATORIOS = Formatar_Relatorios_MD(reincidencia) || ['Nenhum Registro Identificado!']
                    RELATORIOS.map(paragrafo => Script += `> ${paragrafo}\n`);
                    
                }
                if(ofensores){
                    
                    Script += `> **Ofensores**:\n`
                    const RELATORIOS = Formatar_Relatorios_MD(ofensores) || ['Nenhum Registro Identificado!']
                    RELATORIOS.map(paragrafo => Script += `> ${paragrafo}\n`);
                    
                }
                if(advertencias){
                    
                    Script += `> **Advertências**:\n`
                    advertencias.map(item => {
                        let relato_formatado = Formatar_Relatorios_MD(item.relatorio).map(relatorio =>`> \t${relatorio}\n`) ?? [];
                        Script += `> - *CI: ${item.CI}*\n ${relato_formatado.join("")}`
                    })
                    
                }
                
                if(tmr){
                    
                    Script += `> **Tempo Médio de Resolução**:\n`
                    const RELATORIOS = Formatar_Relatorios_MD(tmr) || ['Nenhum Registro Identificado!']
                    RELATORIOS.map(paragrafo => Script += `> ${paragrafo}\n`);
                    
                }

                Script += '\n';
                
            }
            
        }

        return Script;
    }

    Exportar_Objeto = () => {
        return {
            quantidade_os: this.quantidade_os,
            media_diaria_os: this.media_diaria_os,
            reincidencia: this.reincidencia,
            ofensores: this.ofensores,
            advertencias: this.advertencias,
            tmr: this.tmr,
        }
    }

    Importar_Objeto = (Data) => {
        this.quantidade_os = Data.quantidade_os;
        this.media_diaria_os = Data.media_diaria_os;
        this.reincidencia = Data.reincidencia;
        this.ofensores = Data.ofensores;
        this.advertencias = Data.advertencias;
        this.tmr = Data.tmr;
    }

    // Métodos utilitários da Classe

    Verificar_Validacao = (mes, ano, elemento) => {
        //Essa fução retorna true ou false quando uma determinada data e ano já estiverem na estrutura, impedindo ser adicionado novamente.
        const MES = parseInt(mes);
        const ANO = parseInt(ano);
        let Retorno = false;

        for (let item in elemento) {
            if (elemento[item].ano === ANO && elemento[item].mes === MES) {
                Retorno = true;
                break;
            } else {
                Retorno = false;
            }
        }

        return Retorno

    }

    //Gerar a estrutura de dados para o Render do MD:

    Estruturar_Data = () => {

        const DATA_ESTRUTURA = {}

        if (this.quantidade_os && this.quantidade_os.length !== 0) {
            this.quantidade_os.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês
                        "quantidade_os": item.qtd
                    }
                };
            });
        }

        if (this.media_diaria_os && this.media_diaria_os.length !== 0) {
            this.media_diaria_os.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "media_diaria_os": item.media
                    }
                };
            });
        }

        if (this.reincidencia && this.reincidencia.length !== 0) {
            this.reincidencia
            this.reincidencia.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "reincidencia": item.qtd_reincidencia
                    }
                };
            });
        }

        if (this.ofensores && this.ofensores.length !== 0) {
            this.ofensores
            this.ofensores.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "ofensores": item.qtd_ofensores
                    }
                };
            });
        }

        if (this.advertencias && this.advertencias.length !== 0) {
            this.advertencias.forEach(item => {
                // Pega o valor atual de advertências (se não existir, assume 0)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};
                const advertenciasAtuais = mesAtual.advertencias || 0;

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "advertencias": advertenciasAtuais + 1 // Soma +1 a cada ocorrência
                    }
                };
            });
        }

        if (this.tmr && this.tmr.length !== 0) {
            this.tmr
            this.tmr.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "tmr_pj": item.tmr_pj,
                        "tmr_pf": item.tmr_pf,
                    }
                };
            });
        }


        return DATA_ESTRUTURA;
    }

    Estruturar_Relatorios = () => {
        const DATA_ESTRUTURA = {}

        if (this.quantidade_os && this.quantidade_os.length !== 0) {
            this.quantidade_os.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês
                        "quantidade_os": item.relatorio
                    }
                };
            });
        }

        if (this.media_diaria_os && this.media_diaria_os.length !== 0) {
            this.media_diaria_os.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "media_diaria_os": item.relatorio
                    }
                };
            });
        }

        if (this.reincidencia && this.reincidencia.length !== 0) {
            this.reincidencia
            this.reincidencia.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "reincidencia": item.relatorio
                    }
                };
            });
        }

        if (this.ofensores && this.ofensores.length !== 0) {
            this.ofensores
            this.ofensores.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "ofensores": item.relatorio
                    }
                };
            });
        }

        if (this.advertencias && this.advertencias.length !== 0) {
            this.advertencias.forEach(item => {
                // Pega o valor atual do mês (se não existir, inicia como objeto vazio)
                const mesAtual = DATA_ESTRUTURA[item.ano]?.[item.mes] || {};

                // Pega o array de advertências atual daquele mês (se não existir, inicia um array vazio)
                const advertenciasAtuais = mesAtual.advertencias || [];

                DATA_ESTRUTURA[item.ano] = {
                    ...DATA_ESTRUTURA[item.ano],
                    [item.mes]: {
                        ...mesAtual, // Mantém as outras chaves (quantidade_os, media_diaria_os, etc.)
                        "advertencias": [
                            ...advertenciasAtuais, // Mantém as advertências já adicionadas anteriormente no mês
                            {
                                CI: item.CI,
                                relatorio: item.relatorio
                            } // Adiciona o novo objeto com CI e relatorio
                        ]
                    }
                };
            });
        }

        if (this.tmr && this.tmr.length !== 0) {
            this.tmr
            this.tmr.forEach(item => {
                DATA_ESTRUTURA[item.ano] = {
                    ...(DATA_ESTRUTURA[item.ano] || {}),
                    [item.mes]: {
                        ...(DATA_ESTRUTURA[item.ano]?.[item.mes] || {}), // Mantém o que já existe no mês (como quantidade_os)
                        "tmr": item.relatorio,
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