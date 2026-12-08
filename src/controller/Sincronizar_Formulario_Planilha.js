
import { Consultar_Planilha } from "../model/service_Planilha";
import { disparar_notificacao } from "./disparar_notificacao";

// Essa função tem como objetivo pegar toda a estrura de dados dos formulários de comunicação, e
//  realizar a requisição com a planilha do google. 


export const EXPORTAR_PLANILHA = async (objetoData) => {

    let URL_WEB_APP = ""
    
    const isLocalHost = window.location.hostname;

    if (isLocalHost === "localhost"){
        URL_WEB_APP = `/api-google/macros/s/${Consultar_Planilha()}/exec`;
    }else{
        URL_WEB_APP = Consultar_Planilha();
    }


    try {
        const resposta = await fetch(URL_WEB_APP, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            // Aqui o fetch converte o objeto JavaScript em uma string JSON para o payload
            body: JSON.stringify(objetoData),
        });

        // Converte a resposta enviada pelo Apps Script de volta para objeto JavaScript
        const resultado = await resposta.json();

        if (resultado.status === "sucesso") {
            disparar_notificacao("sucesso", resultado.mensagem)
            console.log("Sucesso:", resultado.mensagem);
            return true;
        } else {
            disparar_notificacao("erro", "Erro no Apps Script: " + resultado.mensagem)
            console.error();
            return false;
        }

    } catch (erro) {
        disparar_notificacao("erro", "Erro de conexão ao enviar para a planilha: " + erro);
        console.error("Erro de conexão ao enviar para a planilha:", erro);
        return false;
    }
}

