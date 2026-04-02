const API_PRODUTOS = 'http://localhost:3000/produtos';
const API_CATEGORIAS = 'http://localhost:3000/categorias';

const btnPrimary = document.querySelector('.btn-primary');
const form = document.getElementById('formProduto');
const lista = document.querySelector('#listaProdutos');
const btnCancelar = document.getElementById('btnCancelar')
let idProdutoEmEdicao = null;


async function carregarProdutos() {
    const response = await fetch(API_PRODUTOS);
    const produtos = await response.json();

    lista.innerHTML = '';

    produtos.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>${produto.descricao || "Sem descrição"}</p>
            <p>Preço: R$ ${produto.preco}</p>
            <div class="actions">
                <button class="btn edit">Editar</button>
                <button class="btn delete">Excluir</button>
            </div>`;

        lista.appendChild(card);
        card.querySelector(".edit").addEventListener('click', () => prepararEdicao(produto));
        card.querySelector(".delete").addEventListener('click', () => deletarProduto(produto.id));
    });
}

function prepararEdicao(produto) {
    idProdutoEmEdicao = produto.id;

    document.getElementById("nome").value = produto.nome;
    document.getElementById("descricao").value = produto.descricao;
    document.getElementById("preco").value = produto.preco;
    document.getElementById("quantidade").value = produto.quantidade_estoque;
    document.getElementById("marca").value = produto.marca;
    document.getElementById("modelo").value = produto.modelo;
    document.getElementById("garantia").value = produto.garantia_meses;
    document.getElementById("categoria").value = produto.categoria_id;

    btnPrimary.textContent = 'Atualizar produto';
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const produto = {
        nome: document.getElementById('nome').value,
        descricao: document.getElementById('descricao').value,
        preco: Number(document.getElementById('preco').value),
        quantidade_estoque: Number(document.getElementById('quantidade').value),
        status: 1,
        destaque: 0,
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        garantia_meses: Number(document.getElementById('garantia').value),
        categoria_id: Number(document.getElementById('categoria').value)
    };

    try {
        let url = API_PRODUTOS;
        let metodo = 'POST';
        if (idProdutoEmEdicao) {
            url = `${API_PRODUTOS}/${idProdutoEmEdicao}`;
            metodo = 'PUT';
        }

        const response = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(produto)
        });
        if (response.ok) {
            alert(idProdutoEmEdicao ? 'Produto atualizado!' : 'Produto cadastrado!');
            idProdutoEmEdicao = null;
            form.reset();
            document.querySelector('.btn-primary').textContent = 'Salvar Produto';
            carregarProdutos();
        }
    } catch (error) {
        console.error("Erro na operação:", error);
    }
});

async function deletarProduto(id) {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
        try {
            await fetch(`${API_PRODUTOS}/${id}`, { method: "DELETE" });
            alert("Produto removido!");
            carregarProdutos();
        } catch (error) {
            console.error("Erro ao deletar:", error);
        }
    }
}

async function carregarCategorias() {
    const response = await fetch(API_CATEGORIAS);
    const categorias = await response.json();
    const select = document.getElementById('categoria');

    categorias.forEach((categoria) => {
        const option = document.createElement('option');
        option.value = categoria.id;
        option.textContent = categoria.nome;
        select.appendChild(option);
    });
}

btnCancelar.addEventListener('click', (event) => {
    event.preventDefault();
    form.reset();
    btnPrimary.textContent = 'Salvar Produto'
})

carregarProdutos();
carregarCategorias();