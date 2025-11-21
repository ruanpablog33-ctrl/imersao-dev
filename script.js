let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input");
let dados = [];

async function iniciarBusca() {
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
           // renderizarCards(dados);
        } catch (error) {
            console.error("Erro ao buscar dados:", error);
            return;
        }
    }
}

const termoBusca = campoBusca.value.toLowerCase();
const dadosFiltrados = dados.filter(dado =>
    dado.nome.toLowerCase().includes(termoBusca) ||
    dado.descricao.toLowerCase().includes(termoBusca)
);
renderizarCards(dadosFiltrados);
/*
async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    // Adiciona o listener para o campo de busca
    const campoBusca = document.querySelector("#busca"); // Assumindo que você tem um <input id="busca"> no seu HTML
    if (campoBusca) {
        campoBusca.addEventListener("input", (evento) => {
            const termoBusca = evento.target.value.toLowerCase();
            const dadosFiltrados = dados.filter(dado => {
                return (
                    dado.nome.toLowerCase().includes(termoBusca) ||
                    dado.descricao.toLowerCase().includes(termoBusca)
                );
            });
            renderizarCards(dadosFiltrados);
        });
    }
}
*/
function renderizarCards(dados) {
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";

    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p><strong>Ano de criação:</strong> ${dado.ano}</p>
        <p><strong>Criador:</strong> ${dado.proprietario.criador}</p>
        <p><strong>Organização:</strong> ${dado.proprietario.organizacao}</p>
        <a href=${dado.link} target="_blank">Saber mais</a>
        `
        cardContainer.appendChild(article);
    }
}

carregarDados();