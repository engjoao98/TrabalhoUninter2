// --------------------------------------------------------
// FUNCIONALIDADE 1: ALTERNAR TEMA (CLARO/ESCURO)
// --------------------------------------------------------
const btnTema = document.getElementById("btn-tema");
if (btnTema) {
    btnTema.addEventListener("click", function() {
        document.body.classList.toggle("tema-escuro");
        console.log("Tema alterado pelo usuário.");
    });
}

// --------------------------------------------------------
// FUNCIONALIDADE 2: VALIDAÇÃO DO FORMULÁRIO PARA CONTATO
// --------------------------------------------------------
const formContato = document.getElementById("form-contato");

// VERIFICAÇÃO DE PÁGINA ATUAL
if (formContato) {
    formContato.addEventListener("submit", function(event) {
        // NÃO RECARREGAR
        event.preventDefault();

        // CAPTURA DE VALORES E REMOÇÃO DE ESPAÇOS
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // VERIFICAÇÃO DE PREENCHIMENTO
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos do formulário.");
            return;
        }

        // VERIFICAÇÃO DE E-MAIL
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formatoEmail.test(email)) {
            alert("Por favor, insira um e-mail válido.");
            return;
        }

        // SIMULAÇÃO
        alert("Mensagem enviada com sucesso!");

        // LIMPEZA APÓS ENVIO
        formContato.reset();
    });
}

