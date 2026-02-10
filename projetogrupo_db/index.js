const URL = "usuarios.php";

function isLoggedIn() { return localStorage.getItem("token") !== null; }

function checkAuth() {
  if (!isLoggedIn()) window.location.href = "login.html";
}

window.onload = () => { checkAuth(); show(); };

async function add() {
  const nome = document.getElementById("addUsuario").value;
  const email = document.getElementById("addEmail").value;
  const senha = document.getElementById("addSenha").value;

  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha })
  });
  if (res.ok) { alert("Sucesso!"); show(); }
}

async function edit() {
  const id = document.getElementById("editPos").value;
  const nome = document.getElementById("editUsuario").value;
  const email = document.getElementById("editEmail").value;

  const res = await fetch(`${URL}?id=${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email })
  });
  if (res.ok) { alert("Editado!"); show(); }
}

async function delItem() {
  const id = document.getElementById("delPos").value;
  const res = await fetch(`${URL}?id=${id}`, { method: "DELETE" });
  if (res.ok) { alert("Deletado!"); show(); }
}

async function show() {
  const res = await fetch(URL);
  const usuarios = await res.json();
  let lista = "Lista de Usuários:\n\n";
  usuarios.forEach(u => {
    lista += `ID: ${u.id} | Nome: ${u.nome} | Email: ${u.email}\n\n`;
  });
  document.getElementById("lista").textContent = lista;
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
