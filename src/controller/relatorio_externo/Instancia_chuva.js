
import { Definir_Data_Formatada } from "../Definir_Data_Formatada"
import { Definir_Hora_Formatada } from "../Definir_Hora_Formatada"

export default class Instancia_Chuva {
    constructor(parameters) {
        this.categoria = null
        this.parado = false
        this.relatorio = null
        this.cidade = null
    }


    Get_categoria = () => {
        return this.categoria
    }
    Set_categoria = (Valor) => {
        this.categoria = Valor;
    }

    Get_parado = () => {
        return this.parado;
    }
    Get_relatorio = () => {
        return this.relatorio;
    }
    Get_cidade = () => {
        return this.cidade;
    }

    Set_parado = (Valor) => {
        this.parado = Valor
    }
    Set_relatorio = (Valor) => {
        this.relatorio = Valor
    }
    Set_cidade = (Valor) => {
        this.cidade = Valor
    }

    Exportar_MD = () => {
        let Script = `- Intensidade: ${this.categoria}\n`;
        Script += `- cidade: ${this.cidade}\n`
        Script += `- Precisou Parar para se abrigar? ${this.parado === true ? "Sim" : "Não"}\n`
        Script += `\n${this.relatorio}\n`;

        return Script
    }

    Exportar_mensagem_whats = () => {

        let Script = "*RELATO DE CHUVA*\n\n";
        Script += `- *Data/Hora*: ${Definir_Data_Formatada()} - ${Definir_Hora_Formatada()}\n`
        Script += `- *Cidade*: ${this.Get_cidade()};\n`
        Script += `- *Intensidade*: ${this.Get_categoria()};\n`
        Script += `- *Rota Mobilizada*: ${this.Get_parado() === true?"Sim":"Não"};\n\n`
        Script += `*Relato*\n${this.Get_relatorio()}`

        return Script;
    }

    Exportar_Objeto = () => {
        return {
            categoria: this.categoria,
            parado: this.parado,
            relatorio: this.relatorio,
            cidade: this.cidade,
        }
    }

    Importar_Objeto = (Data) => {
        this.categoria = Data.categoria;
        this.parado = Data.parado;
        this.relatorio = Data.relatorio;
        this.cidade = Data.cidade;
    }

}