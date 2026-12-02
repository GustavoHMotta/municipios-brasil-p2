
const PREFIXO_CACHE = 'municipios-brasil:cache:';

// Salvar os dados de uma consulta
export function salvarCache(chave, dados, atualizadoEm = new Date().toISOString()) {
    try {
        const registro = {
            dados: dados,
            atualizadoEm
        };

        localStorage.setItem(
            PREFIXO_CACHE + chave,
            JSON.stringify(registro)
        );

        return true;

    } catch (erro) {
        console.error('Erro ao salvar cache:', erro);
        return false;
    }
}

// Recuperar os dados armazenados
export function lerCache(chave) {
    try {
        const registro = localStorage.getItem(
            PREFIXO_CACHE + chave
        );

        if (!registro) {
            return null;
        }

        const dados = JSON.parse(registro);

        if (!dados ||
            !Object.hasOwn(dados, 'dados') ||
            !Object.hasOwn(dados, 'atualizadoEm') ||
            typeof dados.atualizadoEm !== 'string' ||
            !Number.isFinite(Date.parse(dados.atualizadoEm)) ||
            dados.dados === null ||
            typeof dados.dados !== 'object') {
            return null;
        }

        return dados;

    } catch (erro) {
        console.error('Erro ao recuperar cache:', erro);
        return null;
    }
}

// Formatar o horário da última atualização
export function formatarHorarioCache(dataISO) {
    const data = new Date(dataISO);

    if (Number.isNaN(data.getTime())) {
        return 'horário desconhecido';
    }

    return data.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    }).replace(':', 'h');
}
