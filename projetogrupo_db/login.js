const LOGIN_URL = "login.php";

async function login() {
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;
  
  try {
    const response = await fetch(LOGIN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "index.html";
    } else {
      document.getElementById("errorMessage").textContent = data.error;
    }
  } catch (error) {
    console.error("Erro:", error);
  }
}

function goToCadastro() { window.location.href = "cadastro.html"; }