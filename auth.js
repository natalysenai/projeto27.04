import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

window.login = function () {
  let email = document.getElementById("email").value.trim();
  let senha = document.getElementById("senha").value;

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  signInWithEmailAndPassword(auth, email, senha)
    .then(() => {
      window.location.href = "index02.html";
    })
    .catch((error) => {
      alert(error.code);
    });
};

window.registrar = function () {
  let email = document.getElementById("email").value.trim();
  let senha = document.getElementById("senha").value;

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  createUserWithEmailAndPassword(auth, email, senha)
    .then(() => {
      alert("Usuário criado!");
    })
    .catch((error) => {
      alert(error.code);
    });
};
