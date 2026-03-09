const MusicaModel = require('../models/musicasModel');

function listarTodos(req, res) {
    try {
        const musicas = MusicaModel.listarTodos();
        res.status(200).json(musicas);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao listar músicas', erro: erro.message });
    }
}

function buscarPorId(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ mensagem: 'ID inválido' });
        const musica = MusicaModel.buscarPorId(id);
        if (musica) res.status(200).json(musica);
        else res.status(404).json({ mensagem: `Música ${id} não encontrada` });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar música', erro: erro.message });
    }
}

function buscarPorNome(req, res) {
    try {
        const { nome } = req.params;
        const musica = MusicaModel.buscarPorNome(nome);
        if (musica) res.status(200).json(musica);
        else res.status(404).json({ mensagem: 'Música não encontrada' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro na busca por nome', erro: erro.message });
    }
}

function criar(req, res) {
    try {
        const { nomemusica, autor, link } = req.body;
        if (!nomemusica || !autor || !link) {
            return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
        }
        const novaMusica = MusicaModel.criar({ nomemusica, autor, link });
        res.status(201).json(novaMusica);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao criar música', erro: erro.message });
    }
}

function atualizar(req, res) {
    try {
        const id = parseInt(req.params.id);
        const { nomemusica, autor, link } = req.body;
        if (isNaN(id)) return res.status(400).json({ mensagem: 'ID inválido' });
        if (!nomemusica || !autor || !link) {
            return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
        }
        const musicaAtualizada = MusicaModel.atualizar(id, { nomemusica, autor, link });
        if (musicaAtualizada) res.status(200).json(musicaAtualizada);
        else res.status(404).json({ mensagem: `Música ${id} não encontrada` });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao atualizar música', erro: erro.message });
    }
}

function deletar(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).json({ mensagem: 'ID inválido' });
        const deletado = MusicaModel.deletar(id);
        if (deletado) res.status(200).json({ mensagem: `Música ${id} removida` });
        else res.status(404).json({ mensagem: `Música ${id} não encontrada` });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao deletar música', erro: erro.message });
    }
}

module.exports = { listarTodos, buscarPorId, buscarPorNome, criar, atualizar, deletar };
