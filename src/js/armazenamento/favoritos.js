const CHAVE_FAVORITOS = 'municipios_favoritos';

async function preferences() {
    try {
        const { Preferences } = await import('@capacitor/preferences');
        // Encapsular o proxy evita que a Promise o trate como thenable.
        return { Preferences };
    } catch (erro) {
        throw new Error('Capacitor Preferences não está disponível neste ambiente.', { cause: erro });
    }
}

export async function listarFavoritos() {
    try {
        const { Preferences: api } = await preferences();
        const { value } = await api.get({ key: CHAVE_FAVORITOS });
        if (!value) return [];
        const dados = JSON.parse(value);
        if (!Array.isArray(dados)) throw new Error('Lista de favoritos inválida.');
        return dados.filter(item => Number.isInteger(item?.id) && typeof item.nome === 'string');
    } catch (erro) {
        console.error('Não foi possível listar favoritos:', erro);
        throw erro;
    }
}

export async function adicionarFavorito(municipio) {
    if (!Number.isInteger(Number(municipio?.id)) || !municipio?.nome?.trim()) {
        throw new Error('Município inválido para favoritar.');
    }
    try {
        const favoritos = await listarFavoritos();
        const id = Number(municipio.id);
        if (favoritos.some(item => item.id === id)) return favoritos;
        favoritos.push({ id, nome: municipio.nome.trim(), estado: municipio.estado ?? '', sigla: municipio.sigla ?? '' });
        const { Preferences: api } = await preferences();
        await api.set({ key: CHAVE_FAVORITOS, value: JSON.stringify(favoritos) });
        return favoritos;
    } catch (erro) {
        console.error('Não foi possível salvar favorito:', erro);
        throw erro;
    }
}

export async function removerFavorito(id) {
    try {
        const favoritos = await listarFavoritos();
        const atualizados = favoritos.filter(item => item.id !== Number(id));
        const { Preferences: api } = await preferences();
        await api.set({ key: CHAVE_FAVORITOS, value: JSON.stringify(atualizados) });
        return atualizados;
    } catch (erro) {
        console.error('Não foi possível remover favorito:', erro);
        throw erro;
    }
}

export async function verificarFavorito(id) {
    const favoritos = await listarFavoritos();
    return favoritos.some(item => item.id === Number(id));
}
