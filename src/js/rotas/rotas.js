import { renderInicio } from '../paginas/inicio/inicio.js';
import { renderResultados } from '../paginas/resultados/resultados.js';
import { renderDetalhe } from '../paginas/detalhe/detalhe.js';

export const rotas = {
    '/': renderInicio,
    '/resultados': renderResultados,
    '/detalhe': renderDetalhe
};