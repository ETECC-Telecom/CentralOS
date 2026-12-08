import { Capturar_Usuario } from "../cadastrar_usuario";

export default class historico_geral {
    constructor({onAlteracao}) {
        this.onAlteracao = onAlteracao || null;
        this.historico = [];
    }

    //Gets e Sets

    GET_historico = () =>{
        return this.historico;
    }

    SET_historico = async (Valor) =>{

        this.historico.push({
            tipo: Valor.tipo,
            data: Valor.data,
            categoria: Valor.categoria,
            relatorio: Valor.relatorio,
        })

        // Pega o momento exato agora (equivalente ao .toISOString() moderno)
        const agora = Temporal.Now.instant();

        this.onAlteracao({
            timestamp: agora.toString(),
            modulo: 'HISTÓRICO GERAL',
            operador: await Capturar_Usuario(),
            acao: 'Novo Registro',
            detalhe: `Foi adicionado um novo registro no histórico geral do tipo ${Valor.tipo} como categoria ${Valor.categoria}`,
        })      
    }

    EDIT_historico = (Index, Valor) =>{

    }

    DELETE_historico = (Index) =>{

    }

    //Métodos da Classe

    Exportar_MD = ()=>{
        let Script = "## Histórico de Feedbacks e Proatividade"


        return Script;
    }

    Exportar_Objeto = ()=>{
        return {
            historico: this.historico,
        }
    }

    Importar_Objeto = (Data)=>{
        this.historico = Data.historico;
    }

}