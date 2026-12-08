

export const Definir_Data_Formatada = () => {
    const hoje = Temporal.Now.plainDateISO();

    const dia = String(hoje.day).padStart(2, '0');
    const mes = String(hoje.month).padStart(2, '0');
    const ano = hoje.year;

    return `${dia}/${mes}/${ano}`;
}