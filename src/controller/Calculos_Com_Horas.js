

// 1. Converte "HH:MM:SS" para o total de segundos
function horarioParaSegundos(horario) {
    const [horas, minutos, segundos] = horario.split(':').map(Number);
    return (horas * 3600) + (minutos * 60) + segundos;
}

// 2. Converte o total de segundos de volta para "HH:MM:SS"
function segundosParaHorario(totalSegundos) {
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = Math.floor(totalSegundos % 60);

    // Garante que sempre terá 2 dígitos (ex: "09" em vez de "9")
    return [horas, minutos, segundos]
        .map(v => String(v).padStart(2, '0'))
        .join(':');
}

// 3. Função principal que tira a média entre dois horários
export function mediaEntreHorarios(horario1, horario2) {
    const seg1 = horarioParaSegundos(horario1);
    const seg2 = horarioParaSegundos(horario2);

    // Média matemática dos segundos
    const mediaSegundos = (seg1 + seg2) / 2;

    return segundosParaHorario(mediaSegundos);
}

