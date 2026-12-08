import { Definir_Data_Formatada } from "../Definir_Data_Formatada"
import { Definir_Hora_Formatada } from "../Definir_Hora_Formatada"

export default class Instancia_Desvio_Rota {
    constructor(parameters) {
        this.motivo = null
        this.categoria = null
        this.torre = false
    }


    Get_motivo = () => {
        return this.motivo
    }
    Set_motivo = (Valor) => {
        this.motivo = Valor;
    }

    Get_categoria = () => {
        return this.categoria;
    }
    Get_torre = () => {
        return this.torre;
    }

    Set_categoria = (Valor) => {
        this.categoria = Valor
    }
    Set_torre = (Valor) => {
        this.torre = Valor
    }

    Exportar_MD = () => {
        let Script = `- Categoria: ${this.categoria}\n`;
        Script += `- Torre Ciente? ${this.torre === true ? "Sim" : "Não"}`;
        Script += this.motivo;

        return Script
    }

    Exportar_mensagem_whats = () => {
        
        let Script = `*RELATO DE ${this.Get_categoria()}*\n\n`
        Script += `*Data/Hora*: ${Definir_Data_Formatada()} - ${Definir_Hora_Formatada()}\n`
        Script += `*Relato*\n${this.Get_motivo()}`
        
        return Script;
    }

    Exportar_Objeto = () => {
        return {
            categoria: this.categoria,
            torre: this.torre,
            motivo: this.motivo,
        }
    }

    Importar_Objeto = (Data) => {
        this.categoria = Data.categoria;
        this.torre = Data.torre;
        this.motivo = Data.motivo;
    }

}