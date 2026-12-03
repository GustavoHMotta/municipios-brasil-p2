import { rotas } from './rotas/rotas.js';
import { renderNavbar } from './navbar/navbar.js';
import { renderEstadoCarregamento } from './componentes/estadoCarregamento.js';
import { renderEstadoErro } from './componentes/estadoErro.js';
import { configurarFavoritoDetalhe } from './paginas/detalhe/detalhe.js';
import { configurarTelaFavoritos } from './paginas/favoritos/favoritos.js';

const app = document.getElementById('app');
renderNavbar();

async function navegar() {
    const hash = window.location.hash.slice(1) || '/';

    const partes = hash.split('/');

    const caminho = '/' + (partes[1] || '');
    const parametro = partes[2];

    const rota = rotas.find(item => item.caminho === caminho);
    const render = rota?.render;

    if (!render) {
        app.innerHTML = `
            <section class="estado-erro">
                <h2>Página não encontrada</h2>
                <a href="#/">Voltar ao início</a>
            </section>
        `;
        return;
    }

    app.innerHTML = renderEstadoCarregamento();

    try {
        app.innerHTML = await render(parametro);

        if (caminho === '/') {
            configurarBusca();
        }
        if (caminho === '/detalhe') configurarFavoritoDetalhe(parametro);
        if (caminho === '/favoritos') configurarTelaFavoritos();

    } catch (erro) {
        console.error(erro);

        app.innerHTML = renderEstadoErro({
            offline: navigator.onLine === false
        });

        const tentarNovamente =
            document.getElementById('tentar-novamente');

        const voltarInicio =
            document.getElementById('voltar-inicio');

        tentarNovamente?.addEventListener('click', navegar);

        voltarInicio?.addEventListener('click', () => {
            if (window.location.hash === '#/' ||
                window.location.hash === '') {
                navegar();
            } else {
                window.location.hash = '#/';
            }
        });
    }
}

function configurarBusca() {
    const botao = document.getElementById('buscar');
    const estado = document.getElementById('estado');

    if (!botao || !estado) {
        return;
    }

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
