import { buscarMunicipios } from '../../servicos/api.js';

export async function renderResultados(idEstado) {
    const municipios = await buscarMunicipios(idEstado);

    municipios.sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR')
    );

const lista = municipios.map(municipio => `
    <li class="municipio">
        <a href="#/detalhe/${municipio.id}">
            ${municipio.nome}
        </a>
    </li>
`).join('');

    return `
        <section>
            <a href="#/">Voltar</a>

            <h2>Municípios encontrados</h2>

            <p>Total: ${municipios.length}</p>

            <ul class="lista-municipios">
                ${lista}
            </ul>
        </section>
    `;
}