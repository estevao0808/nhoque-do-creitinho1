
let carrinho = [];
let toastTimer;


let quantidades = {
    recheado: 1,
    tradicional: 1
};

function alterarQuantidade(tipo, valor) {
    quantidades[tipo] += valor;

    if (quantidades[tipo] < 1) {
        quantidades[tipo] = 1;
    }

    document.getElementById("qtd-" + tipo).textContent =
        quantidades[tipo];
}

function adicionarSelecionado(tipo, nome, preco) {
    let quantidade = quantidades[tipo];

    for (let i = 0; i < quantidade; i++) {
        let item = carrinho.find(
            produto => produto.nome === nome
        );

        if (item) {
            item.quantidade++;
        } else {
            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }
    }

    atualizarCarrinho();
    mostrarNotificacao(
        quantidade + "x " + nome
    );
}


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

    toast.classList.remove("toast-saindo");

    requestAnimationFrame(() => {
        toast.classList.add("toast-visivel");
    });

    toastTimer = setTimeout(() => {
        toast.classList.add("toast-saindo");

        setTimeout(() => {
            toast.classList.remove("toast-visivel", "toast-saindo");
        }, 400);
    }, 3500);
}

function adicionar(nome, preco) {
    let item = carrinho.find(produto => produto.nome === nome);

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    mostrarNotificacao(nome);
}

function remover(nome) {
    let item = carrinho.find(produto => produto.nome === nome);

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

function atualizarCarrinho() {
    let area = document.getElementById("carrinho");
    let totalArea = document.getElementById("total");

    area.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        area.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(item => {
        let subtotal = item.preco * item.quantidade;

        total += subtotal;

        area.innerHTML += `
            <div class="item-carrinho">
                <div>
                    <strong>${item.nome}</strong><br>
                    ${item.quantidade} unidade(s) -
                    R$ ${subtotal.toFixed(2).replace(".", ",")}
                </div>

                <button onclick="remover('${item.nome}')">
                    Remover
                </button>
            </div>
        `;
    });

    totalArea.innerHTML =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

function finalizarPedido() {
    if (carrinho.length === 0) {
        mostrarNotificacao("Adicione algum produto primeiro!");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer uma encomenda:\n\n";
    let total = 0;

    carrinho.forEach(item => {
        let subtotal = item.preco * item.quantidade;
        total += subtotal;

        mensagem += `${item.nome}
Quantidade: ${item.quantidade}
Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}

`;
    });

    mensagem += `Total: R$ ${total.toFixed(2).replace(".", ",")}`;

    let telefone = "5535999393677";

    let link = "https://api.whatsapp.com/send?phone="
        + telefone
        + "&text="
        + encodeURIComponent(mensagem);

    window.open(link, "_blank");
}
