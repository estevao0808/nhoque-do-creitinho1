// CARRINHO DE COMPRAS

let carrinho = [];
let toastTimer;
let toastSaidaTimer;

// QUANTIDADE DE CADA PRODUTO

let quantidades = {
    calabresa: 1,
    mussarela: 1,
    tradicional: 1
};

// ALTERAR QUANTIDADE

function alterarQuantidade(tipo, valor) {

    if (!(tipo in quantidades)) {
        return;
    }

    quantidades[tipo] += valor;

    if (quantidades[tipo] < 1) {
        quantidades[tipo] = 1;
    }

    document.getElementById(
        "qtd-" + tipo
    ).textContent = quantidades[tipo];
}

// ADICIONAR PRODUTO AO CARRINHO

function adicionarSelecionado(tipo, nome, preco) {

    if (!(tipo in quantidades)) {
        return;
    }

    let quantidade = quantidades[tipo];

    let item = carrinho.find(
        produto => produto.nome === nome
    );

    if (item) {
        item.quantidade += quantidade;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: quantidade
        });
    }

    atualizarCarrinho();

    mostrarNotificacao(
        quantidade + "x "
