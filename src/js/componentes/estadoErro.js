export function renderEstadoErro({ offline = false } = {}) {
    const titulo = offline
        ? 'Você está sem internet'
        : 'Não foi possível carregar os dados';

    const mensagem = offline
        ? 'Não existem dados salvos para esta consulta.'
        : 'Ocorreu uma falha na consulta. Tente novamente.';

    return `
        <section class="estado-erro" role="alert">
            <h2>${titulo}</h2>
            <p>${mensagem}</p>

            <div class="acoes-erro">
                <button id="tentar-novamente" type="button">
                    Tentar novamente
                </button>

                <button id="voltar-inicio" type="button">
                    Voltar ao início
                </button>
            </div>
        </section>
    `;
}
