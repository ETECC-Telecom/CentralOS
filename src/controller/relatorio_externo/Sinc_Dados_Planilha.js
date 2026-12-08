import { buscarRelatoriosPorSinc } from "../../model/Service_Dados_Planilha"
import Controller_Relatorio_Externo from "./Controller_Relatorio_Externo"

// Essa função será usada para sincronizar todos os relatórios que não foram encaminhados a planilha!

export const Sinc_Dados_Planilha = async () => {

    const RELATORIOS_SINC = await buscarRelatoriosPorSinc()
    
    if (RELATORIOS_SINC.length === 0){
        return true
    }

    for (const relatorio of RELATORIOS_SINC){

        const OBJETO_RELATORIO = new Controller_Relatorio_Externo();
        OBJETO_RELATORIO.Importar_Objeto(relatorio);

        const RETORNO = await OBJETO_RELATORIO.Enviar_Relatorio();

        if (RETORNO){
            OBJETO_RELATORIO.Set_Sinc(true);
            
            await OBJETO_RELATORIO.Editar();
        }

        
    }

    return true
}