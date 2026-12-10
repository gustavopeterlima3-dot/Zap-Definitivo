(() => {
    const modal = document.querySelector(".modal");
    const contatos = document.querySelectorAll(".chat");
    const grupos = document.querySelectorAll(".grupos")
    const contatoAtivoEl = document.querySelector(".contato-ativo");
    const formMensagem = document.querySelector(".form-mensagem");
    const mensagemInput = document.querySelector("[data-input-mensagem]");
    const historicoLista = document.querySelector("[data-historico]");

    const historicosPorContato = {}; // Cria uma Array pra guardar as mensagens
    let contatoAtual = null;

    function renderizarHistorico() { // Desenha na Tela as Mensagens
        if (!historicoLista) return;
        historicoLista.innerHTML = ""; // Limpa tudo q tava no <ul> antes

        const mensagens = historicosPorContato[contatoAtual] || []; // Busca as Mensagens do Array, senão usa um vazio msm

        mensagens.forEach((texto) => { // Mostra todas as Mensagens
            const item = document.createElement("li");
            item.classList.add("task");

            const conteudo = document.createElement("p");
            conteudo.classList.add("content");
            conteudo.textContent = texto;

            const junto = document.createElement("div");
            junto.classList.add("enviada");

            item.appendChild(conteudo);
            item.appendChild(junto);
            historicoLista.appendChild(item);
        });
    }

    function abrirChat(nomeContato) { // recebe o nome do contato e atualiza o "contatoAtual"
        contatoAtual = nomeContato;

        if (!historicosPorContato[contatoAtual]) {// Cria o array do contato na primeira vez que ele for aberto
            historicosPorContato[contatoAtual] = [];
        }

        if (contatoAtivoEl) {
            contatoAtivoEl.textContent = contatoAtual;
        }

        renderizarHistorico();

        if (modal && !modal.open) { // Se o <dialog> existir e ainda não estiver aberto, abre ele com modal.show().
            modal.show();
        }

        if (mensagemInput) { // Coloca o Cursor Piscando onde tem que digitar mensagem
            mensagemInput.focus();
        }
    }

    contatos.forEach((contatoEl, indice) => {
        contatoEl.addEventListener("click", () => {
            const nomeEl = contatoEl.querySelector(".chat-pfp p");
            const nomeContato = nomeEl
                ? nomeEl.textContent.trim()
                : `Contato ${indice + 1}`; /* Pega o nome, tira os espaços e coloca a numeração no indice pra +1 (comeca em 0)*/

            abrirChat(nomeContato);
        });
    });

    function adicionarMensagem(evento) {
        evento.preventDefault();
        if (!contatoAtual || !mensagemInput) return;// Garante que tem um contato seleciona e um input

        const valor = mensagemInput.value.trim();// .trim tira os espaços
        if (!valor) return;

        if (!historicosPorContato[contatoAtual]) {
            historicosPorContato[contatoAtual] = [];
        }

        historicosPorContato[contatoAtual].push(valor);
        renderizarHistorico();

        mensagemInput.value = "";
        mensagemInput.focus();
    }

    if (formMensagem) {
        formMensagem.addEventListener("submit", adicionarMensagem);
    }

    //Grupo
})();