import { CATEGORIAS_PLANILHAS } from "../../data/variaveis_planilha";

//Utils
import { Definir_Data_Formatada } from "../Definir_Data_Formatada";
import { Definir_Hora_Formatada } from "../Definir_Hora_Formatada";
import { Capturar_Nome_Tecnico } from "../capturar_nome_tecnico";

import { EXPORTAR_PLANILHA } from "../Sincronizar_Formulario_Planilha";
import { db_adicionar_data_planilha } from "../../model/Service_Dados_Planilha";
import { atualizarRelatorio } from "../../model/Service_Dados_Planilha";

//Instancias
import Instancia_Cliente_Sem_Contato from "./Instancia_Cliente_sem_Contato";
import Instancia_Atraso_Rota from "./Instancia_Atraso_Rota";
import Instancia_Hora_Extra from "./Instancia_Hora_Extra";
import Instancia_Imprevisto_Rota from "./Instancia_Imprevisto_Rota";
import Instancia_Desvio_Rota from "./Instancia_Desvio_Rota";
import Instancia_Ajuste_Ponto from "./Instancia_Ajuste_Ponto";
import Instancia_Chuva from "./Instancia_chuva";
import Instancia_Informacao_Extra from "./Instancia_Informacao_Extra";
import Instancia_Falta_Informacao from "./Instancia_falta_informacao";


export default class Controller_Relatorio_Externo {
    constructor(parameters) {
        this.tecnico = Capturar_Nome_Tecnico();
        this.id = null;
        this.categoria = null;
        this.data = Definir_Data_Formatada();
        this.hora = Definir_Hora_Formatada();
        this.sinc = false;
        this.dados = null;


        // Esse dicionário evita o uso de IF's alinhados ou cases para definir o nome.
        this.dicionario_categorias = {
            "Cliente_sem_Contato": "Cliente Sem Contato",
            "Atraso_Inicio_Rota": "Atraso no Inicio da Rota",
            "Motivo_Hora_Extra": "Justificativa de Horas Extras",
            "Imprevisto_Rota": "Imprevisto na Rota",
            "Desvio_Rota": "Desvio de Rota",
            "Reajuste_ponto": "Reajuste de Ponto",
            "Chuva": "Relato de Chuva",
            "Informacao_Extra": "Informações Extras Passadas ao Cliente",
            "Falta_Informacao": "Informações Omitidas na Abertura da OS",
        }

        //Esse dicionário auxilia nas instancias corretas de acordo com a cateogira
        this.dicionario_instancias = {
            "Cliente_sem_Contato": Instancia_Cliente_Sem_Contato,
            "Atraso_Inicio_Rota": Instancia_Atraso_Rota,
            "Motivo_Hora_Extra": Instancia_Hora_Extra,
            "Imprevisto_Rota": Instancia_Imprevisto_Rota,
            "Desvio_Rota": Instancia_Desvio_Rota,
            "Reajuste_ponto": Instancia_Ajuste_Ponto,
            "Chuva": Instancia_Chuva,
            "Informacao_Extra": Instancia_Informacao_Extra,
            "Falta_Informacao": Instancia_Falta_Informacao,
        }
    }

    Get_ID = () => {
        return this.ID;
    }

    Set_ID = (valor) => {
        this.ID = valor
    }

    Get_Categoria = () => {
        return this.categoria;
    }

    Set_Categoria = (valor) => {
        
        //Valida se a categoria informada existe na lista pré definida
        if (!(CATEGORIAS_PLANILHAS.includes(valor))){
            return false;
        }

        this.categoria = valor;

        this.dados = new this.dicionario_instancias[this.categoria]()??{};

        return true
    }

    Get_Sinc = () => {
        return this.sinc;
    }

    Set_Sinc = (valor) => {
        this.sinc = valor
    }

    Exportar_MD = () => {
        let Script = `## Relatório - ${this.dicionario_categorias[this.categoria]??"Categoria Não Informada"}\n\n`
        Script += `- **Data/Hora**: ${this.data} ${this.hora}\n`
        Script += `- **Sincronizado:**: ${this.sinc === true?"Sim":"Não"}\n`
        Script += this.dados?.Exportar_MD()??"> Erro, Não consegui pegar os dados";
        
        return Script;
    }

    Salvar = async() => {
        return await db_adicionar_data_planilha(this.Exportar_Objeto())
    }
    Editar = async() =>{

        return await atualizarRelatorio(this.Exportar_Objeto())
    }

    Enviar_Relatorio = async () => {
        //Primeiro valida se ela já não foi enviada:
        if(this.sinc === true){
            return false
        } 

        const RETORNO = await EXPORTAR_PLANILHA(this.Exportar_Objeto())

        console.log("Se liga:",RETORNO)

        return RETORNO
    }

    Exportar_Objeto = () => {
        
        //Valida primeiramente se a categoria está definida:
        if (this.categoria === null){
            return false;
        }

        return {
            tecnico: this.tecnico,
            id: this.id,
            categoria: this.categoria,
            data: this.data,
            hora: this.hora,
            sinc: this.sinc,
            dados: this.dados?.Exportar_Objeto() ?? {}  //<- Esse aqui tem que usar a função de exporta da classe!
        }
    }

    Importar_Objeto = (Data) => {
        this.tecnico = Data.tecnico
        this.id = Data.id
        this.categoria = Data.categoria
        this.data = Data.data
        this.hora = Data.hora
        this.sinc = Data.sinc

        //Importação acaba sendo mais critico, pois precisamos instancia o objeto de controle correto:

        this.dados = new this.dicionario_instancias[Data.categoria]()??{};
        this.dados.Importar_Objeto(Data.dados)
    }

}