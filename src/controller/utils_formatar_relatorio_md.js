

export const Formatar_Relatorios_MD = (relatorio) =>{
    let texto = relatorio

    // Divide a string onde houver quebras de linha (\n)
    let listaDeParagrafos = texto.split(/\r?\n/);

    return listaDeParagrafos;
}