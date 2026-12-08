import { Capturar_Usuario } from "../cadastrar_usuario";


export default class historico_upgrade {
    constructor({onAlteracao,atualizar_cargo}) {
        this.onAlteracao = onAlteracao || null;
        this.atualizar_cargo = atualizar_cargo || null;

        this.historico = [];
    }

    //Gets e Sets

    GET_historico = () => {
        return this.historico;
    }

    SET_historico = async (Valor) => {
        this.historico.push({
            data: Valor.data,
            cargo: Valor.cargo,
            categoria: Valor.categoria,
        })

        this.atualizar_cargo(Valor.cargo);

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'UPGRADE CARGO',
            operador: await Capturar_Usuario(),
            acao: 'Adicionou novo Cargo',
            detalhe: `Cargo ${Valor.cargo} adicionado por ${Valor.categoria}`,
        })
    }

    //Métodos da Classe

    Exportar_MD = ()=>{
        let Scripts = `- **Último Upgrade**:\n`;

        if (this.historico.length === 0){
            Scripts += "\t- Nenhum Upgrade Registrado!\n"
        }else{
            for(let cargo in this.historico){
                Scripts += `\t- ${this.historico[cargo].data} (${this.historico[cargo].categoria})\n`;
            }
        }

        return Scripts
    }

    Exportar_Objeto = ()=>{
        return {
            historico: this.historico,
        }
    }

    Importar_Objeto = (Data)=>{
        this.historico = Data.historico;
    }



    Exportar_Objeto_Json = () => {
        return JSON.stringify(this.historico);
    }

    Importar_Objeto_Json = (Data) => {
        this.historico = JSON.parse(Data);
    }

}