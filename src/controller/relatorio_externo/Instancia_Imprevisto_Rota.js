
export default class Instancia_Imprevisto_Rota {
    constructor(parameters) {
        this.motivo = null
    }
    

    Get_motivo = () =>{
        return this.motivo
    }
    Set_motivo = (Valor) =>{
        this.motivo = Valor;    
    }

    Exportar_MD = ()=>{
        let Script = `${this.motivo}\n`;
        
        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            motivo: this.motivo,
        }
    }

    Importar_Objeto = (Data)=>{
        this.motivo = Data.motivo;
    }

}