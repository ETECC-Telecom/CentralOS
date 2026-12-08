

export const Cadastrar_Planilha = (link) =>{
    localStorage.setItem('link_planilha', link)
}

export const Consultar_Planilha = () => {
    return localStorage.getItem("link_planilha");
}

