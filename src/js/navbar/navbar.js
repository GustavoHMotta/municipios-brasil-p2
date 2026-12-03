import { rotas } from '../rotas/rotas.js';

export function renderNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    navbar.innerHTML = rotas
        .filter(rota => rota.mostrarNoMenu)
        .map(rota => `<a class="link-navbar" href="#${rota.caminho}">${rota.nome}</a>`)
        .join('');
}
