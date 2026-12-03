import { buscarEstados } from '../../servicos/api.js';
import { renderAvisoCache } from '../../componentes/avisoCache.js';

export async function renderInicio() {
    const estados = await buscarEstados();

    estados.sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR')
    );

    const aviso = renderAvisoCache(estados.cacheInfo);

    const opcoes = estados.map(estado => `
        <option value="${estado.id}">
            ${estado.nome}
        </option>
    `).join('');

    return `
        ${aviso}

        <section class="formulario">
            <h2>Consultar municípios</h2>

            <label for="estado">
                Selecione um estado brasileiro:
            </label>

            <select id="estado">
                <option value="">Selecione um estado</option>
                ${opcoes}
            </select>

            <button id="buscar" type="button">
                Buscar municípios
            </button>
        </section>
    `;
}
