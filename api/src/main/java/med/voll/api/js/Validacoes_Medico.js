document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroMedico');
    const feedback = document.getElementById('feedback');
    
    // Função para mostrar feedback ao usuário
    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `feedback-message ${type}`;
    }

    // Função principal de validação
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão

            const crm = document.getElementById('crm').value.trim();
            const cep = document.getElementById('cep').value.trim();
            const uf = document.getElementById('uf').value.trim();

            // 1. Validação do CEP (8 dígitos)
            if (!/^\d{8}$/.test(cep)) {
                showFeedback('Erro: O CEP deve conter exatamente 8 dígitos numéricos.', 'error');
                return;
            }

            // 2. Validação do CRM (4 a 6 dígitos)
            if (!/^\d{4,6}$/.test(crm)) {
                showFeedback('Erro: O CRM deve conter entre 4 e 6 dígitos numéricos.', 'error');
                return;
            }
            
            // 3. Validação do UF (2 letras)
            if (!/^[A-Za-z]{2}$/.test(uf)) {
                showFeedback('Erro: A UF deve conter exatamente 2 letras.', 'error');
                return;
            }
            
            // Se todas as validações passarem
            // No futuro, aqui seria o código para enviar os dados para a API (POST para /medicos)
            showFeedback('Sucesso! Dados validados localmente. Pronto para enviar à API.', 'success');
            
            // Se fosse para submeter, descomente abaixo:
            // form.submit();
        });
    }
});