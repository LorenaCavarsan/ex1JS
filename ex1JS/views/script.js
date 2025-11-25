// ENTREGA 1

document.addEventListener('DOMContentLoaded', () => {
    // 1. Selecionar elementos do DOM
    const searchButton = document.getElementById('search-button');
    const pokemonInput = document.getElementById('pokemon-input');
    const pokemonInfoDiv = document.getElementById('pokemon-info');

    const historyDiv = document.getElementById('history'); // Div para mostrar o histórico

    // 2. Criar um array para armazenar o histórico de pesquisa
    let searchHistory = [];

    // 3. Adicionar um "ouvinte de evento" ao botão de busca
    searchButton.addEventListener('click', () => {
        // Obter o valor do input e formatá-lo (minúsculas) = toLowerCase
        //trim() = desconsidera o espaço como caracter 
        const pokemonNameOrId = pokemonInput.value.toLowerCase().trim();

        // Chamar a função de busca
        if (pokemonNameOrId) {
            fetchPokemon(pokemonNameOrId);
        } else {
            pokemonInfoDiv.innerHTML = '<p>Por favor, digite o nome ou ID do Pokémon.</p>';
        }
    });

    // 4. Função principal para buscar o Pokémon na API
    async function fetchPokemon(query) {
        // Limpar a área de informações e mostrar "Carregando..."
        pokemonInfoDiv.innerHTML = '<p>Carregando...</p>';
        
        try {
            // Montar a URL da PokeAPI
            const apiUrl = `https://pokeapi.co/api/v2/pokemon/${query}`;
            
            // Fazer a requisição (requer conhecimento de Promises e async/await)
            const response = await fetch(apiUrl);
            
            // Checar se a resposta foi um erro 404 (Pokémon não encontrado)
            if (!response.ok) {
                // Lançar um erro para o bloco catch lidar
                throw new Error('Pokémon não encontrado!');
            }
            
            // Converter a resposta para JSON
            const data = await response.json();
            
            // 5. Exibir os dados do Pokémon
            displayPokemon(data);

            // Adicionar ao histórico de pesquisa
            addToHistory(data.name);

        } catch (error) {
            // Exibir mensagem de erro
            console.error('Erro ao buscar Pokémon:', error);
            pokemonInfoDiv.innerHTML = `<p style="color: red;">Erro: ${error.message}</p>`;
        }
    }

    // 6. Função para formatar e exibir os dados no HTML
    function displayPokemon(pokemon) {
        // Formatar os tipos (ex: 'grass', 'poison' -> 'Grama, Venenoso')
        const types = pokemon.types
            .map(typeInfo => typeInfo.type.name.charAt(0).toUpperCase() + typeInfo.type.name.slice(1)) // Capitaliza
            .join(', ');

        // Criar o conteúdo HTML
        const htmlContent = `
            <h2>${pokemon.name} (#${pokemon.id})</h2>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
            <p><strong>Tipo(s):</strong> ${types}</p>
            <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
        `;
        
        pokemonInfoDiv.innerHTML = htmlContent;
    }

    // 7. Função para adicionar ao histórico de pesquisa
    function addToHistory(query) {
        // Adicionar o Pokémon ao histórico (não repetindo entradas)
        if (!searchHistory.includes(query)) {
            searchHistory.push(query);
        }

        // Exibir o histórico na tela
        updateHistoryDisplay();
    }

    // 8. Função para exibir o histórico na interface
    function updateHistoryDisplay() {
        // Limpar o conteúdo atual do histórico
        historyDiv.innerHTML = '<h3>Histórico de Pesquisas:</h3>';

        // Adicionar cada Pokémon pesquisado à lista
        const historyList = document.createElement('ul');
        searchHistory.forEach(pokemon => {
            const listItem = document.createElement('li');
            listItem.textContent = pokemon;
            historyList.appendChild(listItem);
        });

        historyDiv.appendChild(historyList);
    }

});


