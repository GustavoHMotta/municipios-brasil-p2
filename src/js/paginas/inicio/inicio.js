import { buscarEstados } from '../../servicos/api.js';

export async function renderInicio() {
    const estados = await buscarEstados();

    const opcoes = estados.map(estado => `
        <option value="${estado.id}">
            ${estado.nome}
        </option>
    `).join('');

    return `
        <section class="formulario">
            <h2>Consultar municípios</h2>

            <label for="estado">
                Selecione um estado brasileiro:
            </label>

            <select id="estado">
                <option value="">Selecione um estado</option>
                ${opcoes}
            </select>

            <button id="buscar">
                Buscar municípios
            </button>
        </section>
    `;
}