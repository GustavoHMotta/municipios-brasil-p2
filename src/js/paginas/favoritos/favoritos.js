import { listarFavoritos, removerFavorito } from '../../armazenamento/favoritos.js';

export async function renderFavoritos() {
    try {
        const favoritos = await listarFavoritos();
        if (!favoritos.length) return `<section class="estado-vazio"><h2>Meus favoritos</h2><p>Nenhum município salvo ainda.</p><a href="#/">Consultar municípios</a></section>`;
        const itens = favoritos.map(item => `<li class="municipio"><a href="#/detalhe/${item.id}"><span>${item.nome}<small>${item.estado || 'Estado não informado'}${item.sigla ? ` (${item.sigla})` : ''}</small></span></a><button type="button" data-remover-favorito="${item.id}">Remover dos favoritos</button></li>`).join('');
        return `<section class="resultados"><h2>Meus favoritos</h2><ul class="lista-municipios">${itens}</ul></section>`;
    } catch (erro) {
        console.error(erro);
        return `<section class="estado-erro" role="alert"><h2>Não foi possível carregar favoritos</h2><p>Verifique o suporte a Capacitor Preferences e tente novamente.</p><button id="tentar-favoritos" type="button">Tentar novamente</button></section>`;
    }
}

export function configurarTelaFavoritos() {
    document.querySelectorAll('[data-remover-favorito]').forEach(botao => botao.addEventListener('click', async () => {
        botao.disabled = true;
        try { await removerFavorito(botao.dataset.removerFavorito); window.dispatchEvent(new HashChangeEvent('hashchange')); }
        catch (erro) { botao.disabled = false; alert('Não foi possível remover o favorito.'); }
    }));
    document.getElementById('tentar-favoritos')?.addEventListener('click', () => window.dispatchEvent(new HashChangeEvent('hashchange')));
}
