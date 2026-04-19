async function buscarGithub() {
    try {

        // 👉 COLOCA TEU USER AQUI
        const resposta = await fetch("https://api.github.com/users/Diegojava19");

        if (!resposta.ok) {
            throw new Error("Erro na requisição");
        }

        const dados = await resposta.json();

        // preenchendo dados na tela
        document.getElementById("avatar").src = dados.avatar_url;
        document.getElementById("nome").innerText = dados.name;
        document.getElementById("usuario").innerText = "@" + dados.login;

        document.getElementById("repos").innerText = dados.public_repos;
        document.getElementById("seguidores").innerText = dados.followers;
        document.getElementById("seguindo").innerText = dados.following;

        document.getElementById("link").href = dados.html_url;

    } catch (erro) {
        console.log("Erro:", erro);
    }
}

buscarGithub();