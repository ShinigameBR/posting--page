const form = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');
const feed = document.querySelector('#feed');
const status = document.querySelector('#status');
const botao = document.querySelector('#btn-postar');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Loading UX
  botao.disabled = true;
  botao.innerText = "Postando...";
  status.innerText = "Enviando seu post...";

  const data = {
    title: titulo.value,
    body: conteudo.value,
    userId: 1
  };

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json; charset=UTF-8"
    }
  })
    .then(res => res.json())
    .then(data => {
      criarPost(data);

      titulo.value = '';
      conteudo.value = '';

      status.innerText = "Post criado com sucesso! ✅";
    })
    .catch(() => {
      status.innerText = "Erro ao postar ❌";
    })
    .finally(() => {
      botao.disabled = false;
      botao.innerText = "Postar";
    });
});

// Criar post no feed
function criarPost(data) {
  const post = document.createElement('article');
  post.classList.add('card', 'post');

  // Primeira letra do título = avatar
  const inicial = data.title.charAt(0).toUpperCase();

  post.innerHTML = `
    <div class="post-header">
      <div class="avatar">${inicial}</div>
      <strong>Usuário #${data.userId}</strong>
    </div>
    <h2>${data.title}</h2>
    <p>${data.body}</p>
  `;

  // Adiciona no topo (tipo feed real)
  feed.prepend(post);
}