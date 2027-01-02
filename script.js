
// ======================================
// NHOQUE DO CLEITINHO - CARRINHO
// ======================================

let carrinho = [];
let toastTimer;
let toastSaidaTimer;

const LIMITE_QUANTIDADE = 99;

// CATÁLOGO OFICIAL DOS PRODUTOS

const produtos = {
    calabresa: {
        nome: "Nhoque Recheado de Calabresa",
        preco: 15
    },

    mussarela: {
        nome: "Nhoque Recheado de Mussarela",
        preco: 15
    },

    tradicional: {
        nome: "Nhoque Tradicional",
        preco: 25
    }
};

// QUANTIDADES

let quantidades = {
    calabresa: 1,
    mussarela: 1,
    tradicional: 1
};

// FORMATAÇÃO DE PREÇO

function formatarPreco(valor) {
    return valor.toFixed(2).replace(".", ",");
}

// ALTERAR QUANTIDADE

function alterarQuantidade(tipo, valor) {

    if (!Object.prototype.hasOwnProperty.call(quantidades, tipo)) {
        return;
    }

    if (!Number.isInteger(valor)) {
        return;
    }

    quantidades[tipo] += valor;

    if (quantidades[tipo] < 1) {
        quantidades[tipo] = 1;
    }

    if (quantidades[tipo] > LIMITE_QUANTIDADE) {
        quantidades[tipo] = LIMITE_QUANTIDADE;
    }

    const elemento = document.getElementById("qtd-" + tipo);

    if (elemento) {
        elemento.textContent = quantidades[tipo];
    }
}

// ADICIONAR PRODUTO

function adicionarSelecionado(tipo) {

    if (!Object.prototype.hasOwnProperty.call(produtos, tipo)) {
        return;
    }

    const produto = produtos[tipo];
    const quantidade = quantidades[tipo];

    if (
        !Number.isInteger(quantidade) ||
        quantidade < 1 ||
        quantidade > LIMITE_QUANTIDADE
    ) {
        alert("Quantidade inválida.");
        return;
    }

    let item = carrinho.find(
        produtoCarrinho => produtoCarrinho.tipo === tipo
    );

    if (item) {

        if (item.quantidade + quantidade > LIMITE_QUANTIDADE) {
            alert("Limite de 99 unidades por produto.");
            return;
        }

        item.quantidade += quantidade;

    } else {

        carrinho.push({
            tipo: tipo,
            quantidade: quantidade
        });

    }

    atualizarCarrinho();

    mostrarNotificacao(
        quantidade + "x " + produto.nome
    );
}

// NOTIFICAÇÃO

function mostrarNotificacao(nome) {

    let toast = document.getElementById("mugango-toast");

    if (!toast) {

        toast = document.createElement("div");
        toast.id = "mugango-toast";

        toast.innerHTML = `
            <div class="toast-icone">✓</div>

            <div class="toast-conteudo">
                <strong>Adicionado ao pedido!</strong>
                <span class="toast-mensagem"></span>
                <small>Seu pedido está ficando delicioso!</small>
            </div>
        `;

        document.body.appendChild(toast);
    }

    toast.querySelector(".toast-mensagem").textContent =
        nome + " foi adicionado com sucesso.";

    clearTimeout(toastTimer);
    clearTimeout(toastSaidaTimer);

    toast.classList.remove("toast-saindo");

    requestAnimationFrame(() => {
        toast.classList.add("toast-visivel");
    });

    toastTimer = setTimeout(() => {

        toast.classList.add("toast-saindo");

        toastSaidaTimer = setTimeout(() => {

            toast.classList.remove(
                "toast-visivel",
                "toast-saindo"
            );

        }, 400);

    }, 3500);
}

// REMOVER PRODUTO

function remover(nome) {

    const item = carrinho.find(
        produtoCarrinho =>
            produtos[produtoCarrinho.tipo].nome === nome
    );

    if (!item) {
        return;
    }

    item.quantidade--;

    if (item.quantidade <= 0) {

        carrinho = carrinho.filter(
            produtoCarrinho =>
                produtoCarrinho.tipo !== item.tipo
        );

    }

    atualizarCarrinho();
}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {

    const area = document.getElementById("carrinho");
    const totalArea = document.getElementById("total");

    if (!area || !totalArea) {
        return;
    }

    area.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {

        area.innerHTML = "<p>Seu carrinho está vazio.</p>";

    }

    carrinho.forEach(item => {

        const produto = produtos[item.tipo];

        if (!produto) {
            return;
        }

        const subtotal = produto.preco * item.quantidade;

        total += subtotal;

        const div = document.createElement("div");
        div.className = "item-carrinho";

        const descricao = document.createElement("div");

        const titulo = document.createElement("strong");
        titulo.textContent = produto.nome;

        const detalhes = document.createElement("span");

        detalhes.textContent =
            item.quantidade +
            " unidade(s) - R$ " +
            formatarPreco(subtotal);

        descricao.appendChild(titulo);
        descricao.appendChild(document.createElement("br"));
        descricao.appendChild(detalhes);

        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = "Remover";

        botao.addEventListener("click", () => {
            remover(produto.nome);
        });

        div.appendChild(descricao);
        div.appendChild(botao);

        area.appendChild(div);

    });

    totalArea.textContent =
        "Total: R$ " + formatarPreco(total);
}

// FINALIZAR PEDIDO

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Adicione algum produto ao pedido primeiro!");
        return;

    }

    let mensagem =
        "Olá! Gostaria de fazer uma encomenda:\n\n";

    let total = 0;

    for (const item of carrinho) {

        const produto = produtos[item.tipo];

        if (
            !produto ||
            !Number.isInteger(item.quantidade) ||
            item.quantidade < 1 ||
            item.quantidade > LIMITE_QUANTIDADE
        ) {

            alert("O carrinho possui um item inválido.");
            return;

        }

        const subtotal = produto.preco * item.quantidade;

        total += subtotal;

        mensagem +=
            produto.nome + "\n" +
            "Quantidade: " + item.quantidade + "\n" +
            "Subtotal: R$ " +
            formatarPreco(subtotal) +
            "\n\n";

    }

    mensagem +=
        "Total: R$ " + formatarPreco(total);

    // WHATSAPP

    const telefone = "5535999393677";

    const link =
        "https://api.whatsapp.com/send?phone=" +
        telefone +
        "&text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank", "noopener,noreferrer");

}
