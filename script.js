// CARRINHO DE COMPRAS

let carrinho = [];

let toastTimer;
let toastSaidaTimer;

// QUANTIDADES DOS PRODUTOS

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
        quantidade + "x " + nome
    );

}

// NOTIFICAÇÃO

function mostrarNotificacao(nome) {

    let toast = document.getElementById(
        "mugango-toast"
    );

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "mugango-toast";

        toast.innerHTML = `
            <div class="toast-icone">✓</div>

            <div class="toast-conteudo">

                <strong>
                    Adicionado ao pedido!
                </strong>

                <span class="toast-mensagem"></span>

                <small>
                    Seu pedido está ficando delicioso!
                </small>

            </div>
        `;

        document.body.appendChild(toast);

    }

    toast.querySelector(
        ".toast-mensagem"
    ).textContent =
        nome + " foi adicionado com sucesso.";

    clearTimeout(toastTimer);
    clearTimeout(toastSaidaTimer);

    toast.classList.remove(
        "toast-saindo"
    );

    requestAnimationFrame(() => {

        toast.classList.add(
            "toast-visivel"
        );

    });

    toastTimer = setTimeout(() => {

        toast.classList.add(
            "toast-saindo"
        );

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

    let item = carrinho.find(
        produto => produto.nome === nome
    );

    if (item) {

        item.quantidade--;

        if (item.quantidade <= 0) {

            carrinho = carrinho.filter(
                produto => produto.nome !== nome
            );

        }

    }

    atualizarCarrinho();

}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {

    let area = document.getElementById(
        "carrinho"
    );

    let totalArea = document.getElementById(
        "total"
    );

    area.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {

        area.innerHTML =
            "<p>Seu carrinho está vazio.</p>";

    }

    carrinho.forEach(item => {

        let subtotal =
            item.preco * item.quantidade;

        total += subtotal;

        let div = document.createElement("div");

        div.className = "item-carrinho";

        let descricao = document.createElement("div");

        let titulo = document.createElement("strong");

        titulo.textContent = item.nome;

        let detalhes = document.createElement("span");

        detalhes.textContent =
            item.quantidade +
            " unidade(s) - R$ " +
            subtotal.toFixed(2).replace(".", ",");

        descricao.appendChild(titulo);

        descricao.appendChild(
            document.createElement("br")
        );

        descricao.appendChild(detalhes);

        let botao = document.createElement("button");

        botao.type = "button";

        botao.textContent = "Remover";

        botao.addEventListener("click", () => {
            remover(item.nome);
        });

        div.appendChild(descricao);

        div.appendChild(botao);

        area.appendChild(div);

    });

    totalArea.textContent =
        "Total: R$ " +
        total.toFixed(2).replace(".", ",");

}

// FINALIZAR PEDIDO PELO WHATSAPP

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert(
            "Adicione algum produto ao pedido primeiro!"
        );

        return;

    }

    let mensagem =
        "Olá! Gostaria de fazer uma encomenda:\n\n";

    let total = 0;

    carrinho.forEach(item => {

        let subtotal =
            item.preco * item.quantidade;

        total += subtotal;

        mensagem +=
            item.nome + "\n" +
            "Quantidade: " + item.quantidade + "\n" +
            "Subtotal: R$ " +
            subtotal.toFixed(2).replace(".", ",") +
            "\n\n";

    });

    mensagem +=
        "Total: R$ " +
        total.toFixed(2).replace(".", ",");

    // WHATSAPP DO ESTABELECIMENTO

    let telefone = "5535999393677";

    let link =
        "https://api.whatsapp.com/send?phone=" +
        telefone +
        "&text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank");

}
