

export default class Instancia_Atraso_Rota {
    constructor(parameters) {
        this.motivo = null
        this.tempo = 0
    }
    

    Get_motivo = () =>{
        return this.motivo
    }
    Get_tempo = () =>{
        return this.tempo
    }
    Set_motivo = (Valor) =>{
        this.motivo = Valor;    
    }
    Set_tempo = (Valor) =>{
        this.tempo = Valor;
    }

    Exportar_MD = ()=>{
        let Script = `- **Tempo Perdido:** ${this.tempo} Minutos\n`;
        Script += this.motivo;

        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            motivo: this.motivo,
            tempo: this.tempo,
        }
    }

    Importar_Objeto = (Data)=>{
        this.motivo = Data.motivo;
        this.tempo = Data.tempo;
    }


}