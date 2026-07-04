document.addEventListener("DOMContentLoaded", function () {
    
    // =========================================================================
    // Menu Hamburguer Responsivo
    // =========================================================================
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
            if (navLinks.classList.contains("active")) {
                menuToggle.textContent = "✕";
            } else {
                menuToggle.textContent = "☰";
            }
        });
    }

    // =========================================================================
    // Validação Avançada do Formulário de Contato
    // =========================================================================
    const contactForm = document.getElementById("contactForm");
    
    // Executa a validação apenas se o formulário existir na página atual
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Impede o envio padrão e recarregamento da página
            
            // Captura de elementos de entrada e contêineres de erro
            const nome = document.getElementById("nome");
            const email = document.getElementById("email");
            const mensagem = document.getElementById("mensagem");
            
            const nomeError = document.getElementById("nomeError");
            const emailError = document.getElementById("emailError");
            const mensagemError = document.getElementById("mensagemError");
            const successBox = document.getElementById("successBox");

            let isValid = true;

            // Validação do campo Nome (Mínimo 3 caracteres)
            if (nome && nomeError) {
                if (nome.value.trim().length < 3) {
                    nomeError.style.display = "block";
                    nome.style.borderColor = "#ff3333";
                    isValid = false;
                } else {
                    nomeError.style.display = "none";
                    nome.style.borderColor = "#444";
                }
            }

            // Validação do campo E-mail 
            if (email && emailError) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.value.trim())) {
                    emailError.style.display = "block";
                    email.style.borderColor = "#ff3333";
                    isValid = false;
                } else {
                    emailError.style.display = "none";
                    email.style.borderColor = "#444";
                }
            }

            // Validação do campo Mensagem (Não pode estar vazio)
            if (mensagem && mensagemError) { 
                if (mensagem.value.trim() === "") {
                    mensagemError.style.display = "block";
                    mensagem.style.borderColor = "#ff3333";
                    isValid = false;
                } else {
                    mensagemError.style.display = "none";
                    mensagem.style.borderColor = "#444";
                }
            }

            // =========================================================================
            // Exibição da Caixa de Sucesso Original
            // =========================================================================
            if (isValid) {
                if (successBox) {
                    successBox.style.display = "block"; // Revela a caixa verde estrutural
                    contactForm.reset(); // Limpa todos os campos preenchidos com sucesso

                    // Temporizador para ocultar o aviso após 4 segundos (4000 milissegundos)
                    setTimeout(() => {
                        successBox.style.display = "none";
                    }, 4000);
                }
            }
        });
    }
});