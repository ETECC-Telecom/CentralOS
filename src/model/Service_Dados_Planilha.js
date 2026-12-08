import iniciarDB from "./db";
import { disparar_notificacao } from "../controller/disparar_notificacao";
import { registrarLog } from "../controller/logger";

export async function db_adicionar_data_planilha(Data) {
    const db = await iniciarDB();

    try {
        const idGerado = await db.add('dados_planilha', {
            tecnico: Data.tecnico,
            categoria: Data.categoria,
            data: Data.data,
            hora: Data.hora,
            dados: Data.dados,
            sinc: Data.sinc
        });
        disparar_notificacao("sucesso", `Novo registro de Dados Inserido: ${idGerado}`);
        return [true, idGerado];
    } catch (error) {
        disparar_notificacao("erro", `Registro de Informação não foi adicionada ao banco, erro:\n${error}`);
        await registrarLog({
            tipo: 'ERRO_EXECUCAO_ADICIONAR_INFORMAÇÃO_DB',
            mensagem: error?.message || String(error),
            fonte: 'Service_Dados_Planilha.js',
            linha: null,
            coluna: null,
            stack: error?.stack || null,
            contexto: 'Ocorreu um erro ao tentar inserir um Registro de Informação ao banco de dados.'
        });
        return [false, null];
    }

}

export async function db_ler_todas_datas_planilha() {
    const db = await iniciarDB();
    const Data = await db.getAll('dados_planilha');

    return Data;
}

export async function db_delete_item_data_planilha(id) {
    try {
        const db = await iniciarDB();
        await db.delete('dados_planilha', parseInt(id));
        disparar_notificacao("sucesso", `Data ${id} deletada com sucesso!`);

    } catch (error) {
        disparar_notificacao("erro", `Ocorreu um problema na exclusão, erro:\n${error}`);
        await registrarLog({
            tipo: 'ERRO_EXECUCAO_ADICIONAR_INFORMAÇÃO_DB',
            mensagem: error?.message || String(error),
            fonte: 'Service_Dados_Planilha.js',
            linha: null,
            coluna: null,
            stack: error?.stack || null,
            contexto: 'Ocorreu um erro ao tentar deletar uma Informação de Planilha do banco de dados.'
        });
    }
}

export async function buscarRelatoriosFiltrados(mesDesejado, anoDesejado, categoriaDesejada) {
    // Abre o banco usando a biblioteca idb
    const db = await iniciarDB();
    const tx = db.transaction('dados_planilha', 'readonly');
    const store = tx.objectStore('dados_planilha');

    const resultados = [];
    const mesFormatado = String(mesDesejado).padStart(2, '0');
    const anoStr = String(anoDesejado);
    const categoriaFiltro = categoriaDesejada ? categoriaDesejada.toLowerCase().trim() : 'todos';

    // Com o 'idb', podemos iterar usando um for-await com o cursor!
    let cursor = await store.openCursor();

    while (cursor) {
        const registro = cursor.value;

        // 1. Valida a data (DD/MM/AAAA)
        const [dia, mes, ano] = registro.data.split('/');
        const dataValida = (mes === mesFormatado && ano === anoStr);

        // 2. Valida a categoria
        const categoriaRegistro = registro.categoria ? registro.categoria.toLowerCase().trim() : '';
        const categoriaValida = (categoriaFiltro === 'todos' || categoriaRegistro === categoriaFiltro);

        if (dataValida && categoriaValida) {
            resultados.push(registro);
        }

        cursor = await cursor.continue();
    }

    return resultados;
}

export async function db_get_item_planilha(id) {
    try {
        const db = await iniciarDB();
        const OS = await db.get('dados_planilha', parseInt(id));
        return OS

    } catch (error) {
        disparar_notificacao("erro", `Ocorreu um problema na exclusão, erro:\n${error}`);
        await registrarLog({
            tipo: 'ERRO_EXECUCAO_CAPTURAR_PLANILHA_DB',
            mensagem: error?.message || String(error),
            fonte: 'Service_Dados_Planilha.js',
            linha: null,
            coluna: null,
            stack: error?.stack || null,
            contexto: 'Ocorreu um erro ao tentar capturar relatorio no banco de dados.'
        });
    }
}

export async function buscarRelatoriosPorSinc(statusSinc = false) {
    // Abre o banco usando a biblioteca idb
    const db = await iniciarDB();
    const tx = db.transaction('dados_planilha', 'readonly');
    const store = tx.objectStore('dados_planilha');

    const resultados = [];

    // Itera por todos os registros usando o cursor
    let cursor = await store.openCursor();

    while (cursor) {
        const registro = cursor.value;

        // Filtra estritamente pelo campo sinc
        if (registro.sinc === statusSinc) {
            resultados.push(registro);
        }

        cursor = await cursor.continue();
    }

    return resultados;
}

export async function atualizarRelatorio(relatorioAtualizado) {
    try {
        // 1. Abre o banco usando a biblioteca idb
        const db = await iniciarDB();
        
        // 2. Abre uma transação no modo 'readwrite' (escrita)
        const tx = db.transaction('dados_planilha', 'readwrite');
        const store = tx.objectStore('dados_planilha');

        // 3. O 'put' atualiza o registro com base na chave primária (ex: id)
        await store.put(relatorioAtualizado);

        // 4. Aguarda a transação concluir com sucesso
        await tx.done;
        
        return true;
    } catch (error) {
        console.error('Erro ao atualizar o relatório:', error);
        return false;
    }
}

// export async function db_editar_OS(OS, ID, cliente, data_criacao, categoria) {
//     const db = await iniciarDB();

//     try {
//         const idGerado = await db.put('ordens_servico', {
//             id: parseInt(ID),
//             categoria: categoria,
//             cliente: cliente,
//             data_criacao: data_criacao,
//             objeto: OS
//         });
//         disparar_notificacao("sucesso", `Ordem de Serviço Salva ao Banco com ID`);
//         return [true, idGerado];
//     } catch (error) {
//         disparar_notificacao("erro", `Ordem de Serviço não foi adicionada ao banco, erro:\n${error}`);
//         await registrarLog({
//             tipo: 'ERRO_EXECUCAO_EDITAR_OS_DB',
//             mensagem: error?.message || String(error),
//             fonte: 'Service_Ordens_Servico.js',
//             linha: null,
//             coluna: null,
//             stack: error?.stack || null,
//             contexto: 'Ocorreu um erro ao tentar editar uma OS no banco de dados.'
//         });
//         return [false, null];
//     }

// }