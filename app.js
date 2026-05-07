const lista = document.getElementById("lista");

// carregar ao abrir a página
window.onload = function () {
  mostrarLista();
};

function salvar() {
  const tipo = document.getElementById("tipo").value;
  const atividade = document.getElementById("atividade").value;

  if (atividade === "") {
    alert("Digite uma atividade!");
    return;
  }

  // pegar dados salvos ou criar lista vazia
  let dados = JSON.parse(localStorage.getItem("atividades")) || [];

  // adicionar novo item
  dados.push(tipo + " - " + atividade);

  // salvar no localStorage
  localStorage.setItem("atividades", JSON.stringify(dados));

  // limpar input
  document.getElementById("atividade").value = "";

  // atualizar lista na tela
  mostrarLista();
}

function mostrarLista() {
  let dados = JSON.parse(localStorage.getItem("atividades")) || [];

  lista.innerHTML = "";

  dados.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    lista.appendChild(li);
  });
}

function logout() {
  window.location.href = "index.html";
}