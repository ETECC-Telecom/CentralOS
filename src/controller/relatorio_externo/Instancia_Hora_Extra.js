
export default class Instancia_Hora_Extra {
    constructor(parameters) {
        this.motivo = null
        this.categoria = null
    }
    

    Get_motivo = () =>{
        return this.motivo
    }
    Get_categoria = () =>{
        return this.categoria
    }
    Set_motivo = (Valor) =>{
        this.motivo = Valor;    
    }
    Set_categoria = (Valor) =>{
        this.categoria = Valor;
    }

    Exportar_MD = ()=>{
        let Script = `- **Categoria:** ${this.categoria}\n`;
        Script += this.motivo;

        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            motivo: this.motivo,
            categoria: this.categoria,
        }
    }

    Importar_Objeto = (Data)=>{
        this.motivo = Data.motivo;
        this.categoria = Data.categoria;
    }


}