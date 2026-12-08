
export const Definir_Hora_Formatada = ()=>{
    const agora = Temporal.Now.plainDateTimeISO();
    
    // Hora
    const hora = String(agora.hour).padStart(2, '0');
    const minuto = String(agora.minute).padStart(2, '0');
    const segundo = String(agora.second).padStart(2, '0');
    
    return `${hora}:${minuto}:${segundo}`;
}