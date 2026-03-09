const musicaModel = require("../models/musicaModel");

function listarTodos(req, res) {
  try {
    const musicas = musicaModel.listarTodos();
    res.status(200).json(musicas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar musicas",
      erro: erro.message,
    });
  }
}

function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido - deve ser um número",
      });
    }

    const musica = musicaModel.buscarPorId(id);

    if (musica) {
      res.status(200).json(musica);
    } else {
      res.status(404).json({
        mensagem: `Musica com ID ${id} não encontrada`,
      });
    }

  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar musica por ID",
      erro: erro.message,
    });
  }
}

function criar(req, res) {
  try {

    const { nome, genero, artista } = req.body;

    if (!nome || !genero || !artista) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios: nome, genero e artista",
      });
    }

    if (nome === '' || genero === '' || artista === '') {
      return res.status(400).json({
        mensagem: "O nome, genero e artista não podem ser vazios",
      });
    }

    const novaMusica = musicaModel.criar({
      nome,
      genero,
      artista,
    });

    res.status(201).json(novaMusica);

  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar musica",
      erro: erro.message,
    });
  }
}

function atualizar(req, res) {
  try {

    const id = parseInt(req.params.id);
    const { nome, genero, artista } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    if (!nome || !genero || !artista) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const musicaAtualizada = musicaModel.atualizar(id, {
      nome,
      genero,
      artista,
    });

    if (musicaAtualizada) {
      res.status(200).json(musicaAtualizada);
    } else {
      res.status(404).json({
        mensagem: `Musica com ID ${id} não encontrada`,
      });
    }

  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar musica",
      erro: erro.message,
    });
  }
}

function deletar(req, res) {
  try {

    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = musicaModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `Musica com ID ${id} removida com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `Musica com ID ${id} não encontrada`,
      });
    }

  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar musica",
      erro: erro.message,
    });
  }
}

function buscarPorGenero(req, res) {
  try {

    const { genero } = req.params;

    const musicas = musicaModel.buscarPorGenero(genero);

    res.status(200).json(musicas);

  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar musicas por genero",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorGenero,
};