
export default class Instancia_Informacao_Extra {
    constructor(parameters) {
        this.informacoes_extras = []
    }
    

    Get_informacoes_extras = () =>{
        return this.informacoes_extras
    }
    Set_informacoes_extras = (Valor) =>{
        this.informacoes_extras = Valor;    
    }

    Exportar_MD = ()=>{
        let Script = `INFORMAÇÕES EXTRAS:\n\n`;
        
        if(this.informacoes_extras.length != 0){
            this.informacoes_extras.map(element =>{
                Script += `${element}\n\n`;
            })
        }else{
            Script += "- Não foram anexadas informações complementares!\n";
        }
        
        return Script
    }

    Exportar_Objeto = ()=>{
        return {
            informacoes_extras: this.informacoes_extras,
        }
    }

    Importar_Objeto = (Data)=>{
        this.informacoes_extras = Data.informacoes_extras;
    }

}