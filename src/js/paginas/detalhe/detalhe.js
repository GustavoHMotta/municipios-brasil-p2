import { buscarMunicipio } from '../../servicos/api.js';

export async function renderDetalhe(id) {
    const municipio = await buscarMunicipio(id);

    return `
        <section class="detalhe">
            <a href="#/">Voltar ao início</a>

            <h2>${municipio.nome}</h2>

            <p>Código IBGE: ${municipio.id}</p>
            <p>Estado: ${municipio.estado ?? 'Não informado'}</p>
            <p>Sigla: ${municipio.sigla ?? 'Não informada'}</p>
            <p>Região: ${municipio.regiao ?? 'Não informada'}</p>
        </section>
    `;
}
