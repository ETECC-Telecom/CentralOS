
import Controller_Relatorio_Externo from "./Controller_Relatorio_Externo";

export const Criar_Arquivo_Markdown = (relatorios, mes, ano) => {
    const RELATORIOS = relatorios

    if (!RELATORIOS || RELATORIOS.length === 0) {
        return new File(['Nenhum relatório encontrado para exportação.'], 'relatorios-vazio.md', {
            type: 'text/markdown;charset=utf-8'
        });
    }
	

    let markdownConsolidado = `# Relatórios Exportados\n\n`;
    markdownConsolidado += `- **Período:** ${mes}/${ano}\n\n---\n\n`;
    
    // Itera de forma síncrona pela lista que já está na memória

    for (const itemPlanilha of RELATORIOS) {
        const objetoRelatorio = new Controller_Relatorio_Externo();
        objetoRelatorio.Importar_Objeto(itemPlanilha);

        markdownConsolidado += objetoRelatorio.Exportar_MD();
        markdownConsolidado += `\n`;
    }

    const nomeArquivo = `relatorios-${mes}-${ano}.md`;

    return new File([markdownConsolidado], nomeArquivo, {
        type: 'text/markdown;charset=utf-8'
    });
}