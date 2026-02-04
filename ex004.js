const botao = document.querySelector("#btn-posts");
const input = document.querySelector("#numero");
const lista = document.querySelector("#lista-posts");
const totalPosts = document.querySelector("#total-posts");

// Evento de clique no botão
botao.addEventListener("click", () => {
  let inputValue = input.value; // Pegar o valor digitado no input pelo usuário
  // console.log(inputValue)
  buscarAPI(inputValue)
});

// Função para pegar os dados da API
async function buscarAPI(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
    );
    const dados = await response.json();
    const listaElemento = lista; // Pegando o elemento ul (lista) do HTML

    listaElemento.innerHTML = ''; // Tornando ele vazio, para limpar consultas anteriores 

    // Pegando somente os títulos dos posts
    dados.forEach(post => {
      const itemLista = document.createElement('li'); // criando um elemento li

      itemLista.textContent = `${post.title}`; // Colocando o conteúdo desse li com o titulo do post

      listaElemento.appendChild(itemLista); // Adicionando o li na ul 
    });
    totalPosts.textContent = `Total de posts: ${dados.length}`
    // const tituloPosts = dados.map((post) => {
    //   const itemLista = document.createElement('li');
    //   itemLista.textContent = `${post.title}`;
    //   listaElemento.appendChild(itemLista);
    // })
    // console.log(dados[1].title);
  } catch (err) {
    console.log(err, "Erro ao buscar dados!");
  }
}