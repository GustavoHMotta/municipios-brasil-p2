import { lerCache, salvarCache } from './cache.js';

const BASE_URL = 'https://servicodados.ibge.gov.br/api/v1/localidades';

function adicionarCacheInfo(dados, usandoCache, atualizadoEm) {
    Object.defineProperty(dados, 'cacheInfo', {
        value: { usandoCache, atualizadoEm },
        configurable: true
    });

    return dados;
}

function dadosCacheValidos(dados, formato) {
    if (formato === 'estados') {
        return Array.isArray(dados) && dados.every(item =>
            item && Number.isInteger(item.id) &&
            typeof item.nome === 'string' &&
            typeof item.sigla === 'string' &&
            typeof item.regiao === 'string'
        );
    }

    if (formato === 'municipios') {
        return Array.isArray(dados) && dados.every(item =>
            item && Number.isInteger(item.id) && typeof item.nome === 'string'
        );
    }

    return dados !== null &&
        typeof dados === 'object' &&
        !Array.isArray(dados) &&
        Number.isInteger(dados.id) &&
        typeof dados.nome === 'string';
}

async function consultarComCache(chave, url, converter, formato) {
    try {
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error(`Erro ao consultar o IBGE (${resposta.status})`);
        }

        const respostaApi = await resposta.json();
        const dados = converter(respostaApi);
        const atualizadoEm = new Date().toISOString();

        // A falha ao gravar o cache não deve invalidar uma resposta válida.
        salvarCache(chave, dados, atualizadoEm);

        return adicionarCacheInfo(dados, false, atualizadoEm);
    } catch (erro) {
        const registro = lerCache(chave);

        if (registro && dadosCacheValidos(registro.dados, formato)) {
            return adicionarCacheInfo(
                registro.dados,
                true,
                registro.atualizadoEm
            );
        }

        throw erro;
    }
}

// Buscar todos os estados brasileiros
export async function buscarEstados() {
    return consultarComCache(
        'estados',
        `${BASE_URL}/estados`,
        dados => dados.map(estado => ({
            id: estado.id,
            nome: estado.nome,
            sigla: estado.sigla,
            regiao: estado.regiao.nome
        })),
        'estados'
    );
}

// Buscar municípios de um estado
export async function buscarMunicipios(idEstado) {
    return consultarComCache(
        `municipios-${idEstado}`,
        `${BASE_URL}/estados/${idEstado}/municipios`,
        dados => dados.map(municipio => ({
            id: municipio.id,
            nome: municipio.nome
        })),
        'municipios'
    );
}

// Buscar detalhes de um município
export async function buscarMunicipio(id) {
    return consultarComCache(
        `municipio-${id}`,
        `${BASE_URL}/municipios/${id}`,
        dados => ({
            id: dados.id,
            nome: dados.nome,
            estado: dados.microrregiao?.mesorregiao?.UF?.nome,
            sigla: dados.microrregiao?.mesorregiao?.UF?.sigla,
            regiao: dados.microrregiao?.mesorregiao?.UF?.regiao?.nome
        }),
        'objeto'
    );
}
