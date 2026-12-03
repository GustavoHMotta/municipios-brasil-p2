import { renderInicio } from '../paginas/inicio/inicio.js';
import { renderResultados } from '../paginas/resultados/resultados.js';
import { renderDetalhe } from '../paginas/detalhe/detalhe.js';
import { renderFavoritos } from '../paginas/favoritos/favoritos.js';

// Esta lista é a fonte única das rotas e dos links globais da navegação.
export const rotas = [
    { caminho: '/', nome: 'Início', render: renderInicio, mostrarNoMenu: true },
    { caminho: '/resultados', nome: 'Resultados', render: renderResultados, mostrarNoMenu: false },
    { caminho: '/detalhe', nome: 'Detalhe', render: renderDetalhe, mostrarNoMenu: false },
    { caminho: '/favoritos', nome: 'Favoritos', render: renderFavoritos, mostrarNoMenu: true }
];
