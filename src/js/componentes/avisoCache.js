import { formatarHorarioCache } from '../servicos/cache.js';

export function renderAvisoCache(info) {
    if (!info || !info.usandoCache) {
        return '';
    }

    const horario = formatarHorarioCache(info.atualizadoEm);

    const mensagem = navigator.onLine
        ? 'Não foi possível atualizar os dados.'
        : 'Você está sem conexão com a internet.';

    return `
        <aside class="aviso-cache" role="status">
            <strong>${mensagem}</strong>
            <p>Exibindo dados salvos às ${horario}.</p>
        </aside>
    `;
}
