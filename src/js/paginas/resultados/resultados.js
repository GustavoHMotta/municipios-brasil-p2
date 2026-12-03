import { buscarMunicipios } from '../../servicos/api.js';
import { renderAvisoCache } from '../../componentes/avisoCache.js';
import { renderEstadoVazio } from '../../componentes/estadoVazio.js';

export async function renderResultados(idEstado) {
    const municipios = await buscarMunicipios(idEstado);

    municipios.sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR')
    );

    if (municipios.length === 0) {
        return `
            <section>
                <a href="#/">Voltar ao início</a>
                ${renderEstadoVazio()}
            </section>
        `;
    }

    const aviso = renderAvisoCache(municipios.cacheInfo);

    const lista = municipios.map(municipio => `
        <li class="municipio">
            <a href="#/detalhe/${municipio.id}">
                ${municipio.nome}
            </a>
        </li>
    `).join('');

    return `
        <section class="resultados">
            <a href="#/">Voltar ao início</a>

            <h2>Municípios encontrados</h2>

            ${aviso}

            <p>Total: ${municipios.length} municípios</p>

            <ul class="lista-municipios">
                ${lista}
            </ul>
        </section>
    `;
}
