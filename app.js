const lista = document.getElementById("lista");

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

  let dados = JSON.parse(localStorage.getItem("atividades")) || [];

  dados.push(tipo + " - " + atividade);

  localStorage.setItem("atividades", JSON.stringify(dados));

  document.getElementById("atividade").value = "";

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
