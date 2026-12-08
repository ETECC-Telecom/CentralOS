


export const Validar_TMR = (valor = "00:00:00") => {
    // Essa função valida a TMR do téncico retornando:
    // true - caso esteja maior que o esperado;
    // false - CAso esteja menor que o esperado;


    //Primeiro convertemos o limite:
    const [horas_limite, minutos_limite, segundos_limite] = "01:50:00".split(':').map(Number);
    const Segundos_limite_calc = (horas_limite * 3600) + (minutos_limite * 60) + segundos_limite;

    //Agora convertemos o Tempo informado:
    const [horas_comparado, minutos_comparado, segundos_comparado] = valor.split(':').map(Number);
    const Segundos_comparadacao_calc = (horas_comparado * 3600) + (minutos_comparado * 60) + segundos_comparado;

    //Comparamos:

    if (Segundos_comparadacao_calc > Segundos_limite_calc) {
        return true
    } else {
        return false
    }

}

export const Validar_Media_Diaria = (valor = 0.0) => {
    // Essa função retorna um valor de 0 a 2 de acordo com o parâmetro para a média diária de OS;
    // 0 - A média é superior ao esperado
    // 1 - A média está dentro do padrão
    // 2 - A média está a baixo do esperado.

    if (valor >= 7) {
        return 0
    } else if (valor >= 5) {
        return 1
    } else {
        return 2
    }

}