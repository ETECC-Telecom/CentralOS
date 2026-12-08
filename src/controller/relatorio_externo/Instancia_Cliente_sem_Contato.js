

export default class Instancia_Cliente_Sem_Contato {
    constructor(parameters) {
        this.cliente = null
        this.minutos_perdidos = 0 
        this.quantidade_visitas = 0 
        this.observacao = null
    }

    Get_cliente = ()=>{
        return this.cliente;
    }

    Set_cliente = (Valor)=>{
    
        this.cliente = Valor;
    }

    Get_minutos_perdidos = ()=>{
        return this.minutos_perdidos;
    }

    Set_minutos_perdidos = (Valor)=>{
        
        this.minutos_perdidos = Valor;
    }

    Get_quantidade_visitas = ()=>{
        return this.quantidade_visitas;
    }

    Set_quantidade_visitas = (Valor)=>{
        this.quantidade_visitas = Valor
    }

    Get_observacao = ()=>{
        return this.observacao
    }

    Set_observacao = (Valor)=>{
        this.observacao = Valor;
    }

    Exportar_MD = ()=>{
        let Script = `- **Cliente**: ${this.cliente}\n`;
        Script += `- **Tempo de Espera:** ${this.minutos_perdidos} Minutos\n`
        Script += `- **Qtd de Visitas:** ${this.quantidade_visitas} Visitas\n\n`
        Script += this.observacao;

        return Script
    }
    
    Exportar_mensagem_whats = () => {
        let Script = "*CLIENTE SEM CONTATO*\n\n"
        Script += `- Cliente: ${this.Get_cliente()}\n`
        Script += `- Tempo de Espera: ${this.Get_minutos_perdidos()} Minutos\n`
        Script += `- Qtd de Visitas: ${this.Get_quantidade_visitas()} Visitas\n\n`
        Script += `*Relato*:\n${this.Get_observacao()}`
        return Script;
    }

    Exportar_Objeto = ()=>{
        return {
            cliente: this.cliente,
            minutos_perdidos: this.minutos_perdidos,
            quantidade_visitas: this.quantidade_visitas,
            observacao: this.observacao,
        }
    }

    Importar_Objeto = (Data)=>{
        this.cliente = Data.cliente;
        this.minutos_perdidos = Data.minutos_perdidos;
        this.quantidade_visitas = Data.quantidade_visitas;
        this.observacao = Data.observacao;
    }


}