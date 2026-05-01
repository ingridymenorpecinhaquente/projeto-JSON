const fs = require("fs");

// ler o JSON
const dados = fs.readFileSync("banco_de_dados.json");
let produtos = JSON.parse(dados);

// 1. Mostrar produtos
function mostrarProdutos() {
  console.log(produtos);
}

// 2. Filtrar por preço
function filtrarPorPreco(valor) {
  const resultado = produtos.filter(p => p.preco < valor);
  console.log(resultado);
}

// 3. Encontrar produto
function encontrarProduto(nome) {
  const produto = produtos.find(p => p.nome === nome);
  console.log(produto);
}

// 4. Adicionar produto
function adicionarProduto(novoProduto) {
  produtos.push(novoProduto);
  salvar();
}

// 5. Aplicar desconto
function aplicarDesconto(porcentagem) {
  produtos = produtos.map(p => {
    return {
      ...p,
      preco: p.preco * (1 - porcentagem / 100)
    };
  });
  salvar();
}

// salvar no JSON
function salvar() {
  fs.writeFileSync("banco_de_dados.json", JSON.stringify(produtos, null, 2));
}

// ================= TESTES =================

mostrarProdutos();
filtrarPorPreco(100);
encontrarProduto("Mouse");

//adicionarProduto({
  //id: 3,
  //nome: "Teclado",
  //preco: 120,
  //categoria: "Acessórios",
  //marca: "Redragon",
  //estoque: 20
//});

//aplicarDesconto(10);
