const produtos = [
  {
    id: 1,
    nome: "Notebook",
    preco: 3500,
    categoria: "Informática",
    marca: "Dell",
    estoque: 10
  },
  {
    id: 2,
    nome: "Mouse",
    preco: 80,
    categoria: "Acessórios",
    marca: "Logitech",
    estoque: 50
  },
  {
    id: 3,
    nome: "Teclado",
    preco: 120,
    categoria: "Acessórios",
    marca: "Redragon",
    estoque: 30
  },
  {
    id: 4,
    nome: "Monitor",
    preco: 900,
    categoria: "Informática",
    marca: "Samsung",
    estoque: 15
  },
  {
  id: 5,
  nome: "Headset",
  preco: 200,
  categoria: "Áudio",
  marca: "HyperX",
  estoque: 20
  },
  {
    id: 6,
    nome: "Webcam",
    preco: 150,
    categoria: "Acessórios",
    marca: "Logitech",
    estoque: 25
  },
  {
    id: 7,
    nome: "HD Externo",
    preco: 400,
    categoria: "Armazenamento",
    marca: "Seagate",
    estoque: 12
  },
  {
    id: 8,
    nome: "Pendrive",
    preco: 50,
    categoria: "Armazenamento",
    marca: "Kingston",
    estoque: 60
  },
  {
    id: 9,
    nome: "Cadeira Gamer",
    preco: 1200,
    categoria: "Móveis",
    marca: "DXRacer",
    estoque: 5
  },
  {
    id: 10,
    nome: "Placa de Vídeo",
    preco: 2500,
    categoria: "Hardware",
    marca: "NVIDIA",
    estoque: 8
  }
];

console.log(produtos);

const fs = require("fs");
fs.writeFileSync("banco_de_dados.json",JSON.stringify(produtos, null, 2));
console.log("JSON criado com sucesso!")