document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroMedico');
    const feedback = document.getElementById('feedback');
    
    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `feedback-message ${type}`;
    }

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão

            const crm = document.getElementById('crm').value.trim();
            const cep = document.getElementById('cep').value.trim();
            const uf = document.getElementById('uf').value.trim();

            if (!/^\d{8}$/.test(cep)) {
                showFeedback('Erro: O CEP deve conter exatamente 8 dígitos numéricos.', 'error');
                return;
            }

            if (!/^\d{4,6}$/.test(crm)) {
                showFeedback('Erro: O CRM deve conter entre 4 e 6 dígitos numéricos.', 'error');
                return;
            }

            if (!/^[A-Za-z]{2}$/.test(uf)) {
                showFeedback('Erro: A UF deve conter exatamente 2 letras.', 'error');
                return;
            }
            
            
            
            showFeedback('Sucesso! Dados validados localmente. Pronto para enviar à API.', 'success');
            
            const dados = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            crm: document.getElementById('crm').value,
            especialidade: document.getElementById('especialidade').value,

            endereco: {
        logradouro: document.getElementById('logradouro').value,
        bairro: document.getElementById('bairro').value, 
        cidade: document.getElementById('cidade').value, 
        uf: document.getElementById('uf').value,         
        cep: document.getElementById('cep').value,

        numero: document.getElementById('numero').value,
        complemento: document.getElementById('complemento').value
    }
            };

        fetch('http://localhost:8080/medicos', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })
        .then(response => {
            if (response.ok) {
                showFeedback('Cadastro realizado com sucesso!', 'success');
                form.reset(); 
            } else {
                response.json().then(errorData => {
                    showFeedback(`Erro ao cadastrar: ${errorData.message || response.statusText}`, 'error');
                });
            }
        })
        .catch(error => {
            showFeedback('Erro de conexão com o servidor.', 'error');
        });
                    
                });
            }
        });