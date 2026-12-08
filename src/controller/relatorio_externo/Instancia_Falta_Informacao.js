
export default class Instancia_Falta_Informacao {
    constructor(parameters) {
        this.cliente = null
        this.operador = null
        this.informacoes_omitidas = []
    }
    

    Get_cliente = () =>{
        return this.cliente
    }

    Get_operador = () =>{
        return this.operador
    }

    Get_informacoes_omitidas = () =>{
        return this.informacoes_omitidas
    }

    Set_cliente = (Valor) =>{
        this.cliente = Valor;
    }

    Set_operador = (Valor) =>{
        this.operador = Valor;
    }

    Set_informacoes_omitidas = (Valor) =>{
        this.informacoes_omitidas = Valor;
    }


    Exportar_MD = ()=>{
        let Script = `- **Cliente**: ${this.cliente}\n`;
        Script = `- **Operador**: ${this.operador}\n`;
        Script = "\nINFORMAÇÕES OMITIDAS:\n"
        
        if(this.informacoes_omitidas.length != 0){
            Script += `- ${this.informacoes_omitidas.join("\n- ")}`;
        }else{
            Script += "Nenhuma informação anexada!\n"
        }

        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            cliente: this.cliente,
            operador: this.operador,
            informacoes_omitidas: this.informacoes_omitidas,
        }
    }

    Importar_Objeto = (Data)=>{
        this.cliente = Data.cliente;
        this.operador = Data.operador;
        this.informacoes_omitidas = Data.informacoes_omitidas;
    }

}