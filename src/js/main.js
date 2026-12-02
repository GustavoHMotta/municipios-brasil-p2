import { rotas } from './rotas/rotas.js';

const app = document.getElementById('app');

async function navegar() {
    const hash = window.location.hash.slice(1) || '/';

    const partes = hash.split('/');

    const caminho = '/' + (partes[1] || '');
    const parametro = partes[2];

    const render = rotas[caminho];

    app.textContent = 'Carregando...';

    try {
        if (!render) {
            app.textContent = 'Página não encontrada.';
            return;
        }

        app.innerHTML = await render(parametro);

        if (caminho === '/') {
            configurarBusca();
        }

    } catch (erro) {
        app.textContent = 'Não foi possível carregar os dados.';
        console.error(erro);
    }
}

function configurarBusca() {
    const botao = document.getElementById('buscar');
    const estado = document.getElementById('estado');

    botao.addEventListener('click', () => {
        if (!estado.value) {
            alert('Selecione um estado.');
            return;
        }

        window.location.hash = `/resultados/${estado.value}`;
    });
}

window.addEventListener('hashchange', navegar);

navegar();