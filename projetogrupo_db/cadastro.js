const URL = "usuarios.php";

async function cadastrar() {
    const nome = document.getElementById("addUsuario").value;
    const email = document.getElementById("addEmail").value;
    const senha = document.getElementById("addSenha").value;
    
    try {
        const res = await fetch(URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, email, senha })
        });
        if (res.ok) {
            document.getElementById("successMessage").innerText = "Cadastrado! Redirecionando...";
            setTimeout(() => window.location.href = "login.html", 2000);
        } else {
            const data = await res.json();
            document.getElementById("errorMessage").innerText = data.error;
        }
    } catch (err) {
        console.error(err);
    }
}