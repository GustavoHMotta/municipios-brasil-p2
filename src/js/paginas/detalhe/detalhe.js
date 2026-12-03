import { buscarMunicipio } from '../../servicos/api.js';
import { renderAvisoCache } from '../../componentes/avisoCache.js';
import { verificarFavorito, adicionarFavorito, removerFavorito } from '../../armazenamento/favoritos.js';

export async function renderDetalhe(id) {
    const municipio = await buscarMunicipio(id);

    const aviso = renderAvisoCache(municipio.cacheInfo);
    const favorito = await verificarFavorito(municipio.id);

    return `
        <section class="detalhe">
            <a href="#/">Voltar ao início</a>

            ${aviso}

            <h2>${municipio.nome}</h2>

            <p>Código IBGE: ${municipio.id}</p>
            <p>Estado: ${municipio.estado ?? 'Não informado'}</p>
            <p>Sigla: ${municipio.sigla ?? 'Não informada'}</p>
            <p>Região: ${municipio.regiao ?? 'Não informada'}</p>
            <button id="alternar-favorito" type="button">${favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}</button>
            <p id="feedback-favorito" role="status"></p>
        </section>
    `;
}

export function configurarFavoritoDetalhe(id) {
    const botao = document.getElementById('alternar-favorito');
    botao?.addEventListener('click', async () => {
        botao.disabled = true;
        try {
            if (botao.textContent.includes('Adicionar')) {
                const municipio = await buscarMunicipio(id);
                await adicionarFavorito(municipio);
                botao.textContent = 'Remover dos favoritos';
                document.getElementById('feedback-favorito').textContent = 'Município salvo nos favoritos.';
            } else {
                await removerFavorito(id);
                botao.textContent = 'Adicionar aos favoritos';
                document.getElementById('feedback-favorito').textContent = 'Município removido dos favoritos.';
            }
        } catch (erro) { document.getElementById('feedback-favorito').textContent = erro.message; }
        finally { botao.disabled = false; }
    });
}
