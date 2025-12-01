document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroPaciente');
    const feedback = document.getElementById('feedback');
    
    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `feedback-message ${type}`;
    }

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão

            const cpf = document.getElementById('cpf').value.trim();
            const cep = document.getElementById('cep').value.trim();
            const uf = document.getElementById('uf').value.trim();

            // 1. Validação do CPF (11 dígitos)
            if (!/^\d{11}$/.test(cpf)) {
                showFeedback('Erro: O CPF deve conter exatamente 11 dígitos numéricos.', 'error');
                return;
            }
            
            // 2. Validação do CEP (8 dígitos)
            if (!/^\d{8}$/.test(cep)) {
                showFeedback('Erro: O CEP deve conter exatamente 8 dígitos numéricos.', 'error');
                return;
            }
            
            // 3. Validação do UF (2 letras)
            if (!/^[A-Za-z]{2}$/.test(uf)) {
                showFeedback('Erro: A UF deve conter exatamente 2 letras.', 'error');
                return;
            }

            // Se todas as validações passarem
            showFeedback('Sucesso! Dados validados localmente. Pronto para enviar à API.', 'success');
        });
    }
});