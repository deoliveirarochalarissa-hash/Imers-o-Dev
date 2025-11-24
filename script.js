document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.getElementById('card-container');
    const searchInput = document.querySelector('div input'); // Campo de busca
    const cards = document.querySelectorAll('.card');
    const homeTitle = document.querySelector('header h1'); // Título "Crochet"
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close-btn');

    // Elementos do Modal
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalYear = document.getElementById('modal-year');
    const modalDesc = document.getElementById('modal-desc');
    const modalLink = document.getElementById('modal-link');

    const searchButton = document.getElementById('botao-busca'); // Botão de busca

    let jsonData = [];

    // Carrega os dados do JSON
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            jsonData = data;
            // Inicialmente, exibe todos os cards
            displayCards(jsonData);
        })
        .catch(error => console.error('Erro ao carregar dados do JSON:', error));

    // Função para fechar o modal
    const closeModal = () => {
        modal.classList.remove('modal-visible');
        modalOverlay.classList.remove('modal-visible');
    };

    // Função para exibir os cards na tela
    const displayCards = (data) => {
        cardContainer.innerHTML = ''; // Limpa os cards existentes
        data.forEach(item => {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
                <img src="${item.imagem}" alt="Imagem de ${item.nome}">
                <h2>${item.nome}</h2>
                <p><strong>Ano:</strong> ${item.ano}</p>
                <p>${item.descricao}</p>
            `;

            // Adiciona evento de clique para abrir o modal
            card.addEventListener('click', () => {
                // Preenche o modal com os dados do card clicado
                modalImg.src = item.imagem;
                modalTitle.textContent = item.nome;
                modalYear.textContent = item.ano;
                modalDesc.textContent = item.descricao;
                modalLink.href = item.link;

                // Exibe o modal
                modal.classList.add('modal-visible');
                modalOverlay.classList.add('modal-visible');
            });

            cardContainer.appendChild(card);
        });
    };

    // Função de busca
    const handleSearch = () => {
        const searchTerm = searchInput.value.toLowerCase();

        if (searchTerm.trim() === '') {
            displayCards(jsonData); // Se a busca estiver vazia, mostra todos
            return;
        }

        const filteredData = jsonData.filter(item => {
            const nome = item.nome.toLowerCase();
            const descricao = item.descricao.toLowerCase();
            return nome.includes(searchTerm) || descricao.includes(searchTerm);
        });

        displayCards(filteredData);
    };

    // Adiciona eventos para fechar o modal
    closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Adiciona evento de clique ao botão de busca
    searchButton.addEventListener('click', (event) => {
        event.preventDefault(); // Previne o comportamento padrão do formulário (recarregar a página)
        handleSearch();
    });

    // Opcional: buscar ao pressionar "Enter" no campo de input
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleSearch();
        }
    });

    // Adiciona evento de clique no título para voltar ao início
    homeTitle.addEventListener('click', () => {
        searchInput.value = ''; // Limpa o campo de busca
        displayCards(jsonData); // Exibe todos os cards novamente
    });
});