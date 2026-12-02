
const BASE_URL = 'https://servicodados.ibge.gov.br/api/v1/localidades';

// Buscar todos os estados brasileiros
export async function buscarEstados() {
    const resposta = await fetch(`${BASE_URL}/estados`);

    if (!resposta.ok) {
        throw new Error('Erro ao buscar estados');
    }

    const dados = await resposta.json();

    return dados.map(estado => ({
        id: estado.id,
        nome: estado.nome,
        sigla: estado.sigla,
        regiao: estado.regiao.nome
    }));
}

// Buscar municípios de um estado
export async function buscarMunicipios(idEstado) {
    const resposta = await fetch(
        `${BASE_URL}/estados/${idEstado}/municipios`
    );

    if (!resposta.ok) {
        throw new Error('Erro ao buscar municípios');
    }

    const dados = await resposta.json();

    return dados.map(municipio => ({
        id: municipio.id,
        nome: municipio.nome
    }));
}

// Buscar detalhes de um município
export async function buscarMunicipio(id) {
    const resposta = await fetch(
        `${BASE_URL}/municipios/${id}`
    );

    if (!resposta.ok) {
        throw new Error('Erro ao buscar município');
    }

    const dados = await resposta.json();

    return {
        id: dados.id,
        nome: dados.nome,
        estado: dados.microrregiao?.mesorregiao?.UF?.nome,
        sigla: dados.microrregiao?.mesorregiao?.UF?.sigla,
        regiao: dados.microrregiao?.mesorregiao?.UF?.regiao?.nome
    };
}
