
export default class Instancia_Ajuste_Ponto {
    constructor(parameters) {
        this.motivo = null
        this.data = null
        this.ponto = []
    }
    

    Get_motivo = () =>{
        return this.motivo
    }
    Set_motivo = (Valor) =>{
        this.motivo = Valor;    
    }

    Get_data = () =>{
        return this.data
    }

    Get_ponto = () =>{
        return this.ponto
    }

    Set_data = (Valor) =>{
        this.data = Valor
    }

    Set_ponto = (Valor) =>{
        this.ponto = Valor
    }

    Exportar_MD = ()=>{
        let Script = `- Data do Reajuste: ${this.data}\n`;
        Script += `- Pontos: ${this.ponto.length ===0? "Não informado!":this.ponto.join()}`        
        Script += `${this.motivo}\n`;
        
        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            motivo: this.motivo,
            data: this.data,
            ponto: this.ponto,
        }
    }

    Importar_Objeto = (Data)=>{
        this.motivo = Data.motivo;
        this.data = Data.data;
        this.ponto = Data.ponto;
    }

}