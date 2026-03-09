let musicas = [
  {
    id: 1,
    nome: "everbrom",
    artista:'miguel',
    
  },
  {
    id: 2,
    nome: 'run it up the hills',
    artista: 'giovanni',
  
  },
];
let proximoId = 3;
function listarTodos() {
  return musicas;
}
function buscarPorId(id) {
  return musicas.find((m) => m.id === id);
}

function criar(dados) {
  const novaMusica = {
    id: proximoId++, // Atribui ID e incrementa
    nome: dados.nome,
    artista: dados.artista,
    genero: dados.genero,
  };
  // Adicionar a musica ao array
  musicas.push(novaMusica);
  // Retornar o produto criado
  return novaMusica;
}
// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto existente
// PARÂMETROS:
// - id (número): identificador do produto
// - dados (objeto): novos dados do produto
// RETORNO: Produto atualizado ou null se não encontrar
// ============================================================
function atualizar(id, dados) {
  // Encontrar a posição da musica no array
  const indice = musicas.findIndex((m) => m.id === id);
  // Se não encontrou, retornar null
  if (indice === -1) {
    return null;
  }
  // Atualizar o produto mantendo o ID original
  musicas[indice] = {
    id, // Mantém o ID original
    nome: dados.nome,
    artista: dados.artista,
    genero: dados.genero,
  };
  // Retornar o produto atualizado
  return musicas[indice];
}
// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do array
// PARÂMETRO: id (número) - identificador do produto
// RETORNO: true se deletou, false se não encontrou
// ============================================================
function deletar(id) {
  // Encontrar a posição da musica
  const indice = musicas.findIndex((m) => m.id === id);
  // Se não encontrou, retornar false
  if (indice === -1) {
    return false;
  }
  // Remover a musica do array
  // splice(posição, quantidade) remove elementos
  musicas.splice(indice, 1);
  // Retornar true indicando sucesso
  return true;
}
// ============================================================
// FUNÇÃO: buscarPorGenero
// DESCRIÇÃO: Filtra produtos por genero
// PARÂMETRO: genero (string) - nome da genero
// RETORNO: Array com produtos da genero (pode ser vazio)
// ============================================================
function buscarPorGenero(genero) {
  // filter() retorna um novo array com os que satisfazem
  // toLowerCase() garante busca case-insensitive
  return musicas.filter(
    (m) => m.genero.toLowerCase() === genero.toLowerCase(),
  );
}
// ============================================================
// EXPORTAR AS FUNÇÕES
// Tornamos as funções disponíveis para outros arquivos
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorGenero,
};
