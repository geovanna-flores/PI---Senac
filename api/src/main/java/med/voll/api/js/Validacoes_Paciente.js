

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastroPaciente');
    const feedback = document.getElementById('feedback');

    form.addEventListener('submit', (event) => {
        event.preventDefault();


        const dados = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            cpf: document.getElementById('cpf').value,
            endereco: {
                logradouro: document.getElementById('logradouro').value,
                cep: document.getElementById('cep').value,
                bairro: document.getElementById('bairro').value,
                cidade: document.getElementById('cidade').value,
                uf: document.getElementById('uf').value,
                numero: document.getElementById('numero').value,
                complemento: document.getElementById('complemento').value 
            }
        };

        fetch('http://localhost:8080/pacientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })
        .then(response => {
            if (response.ok) {

                feedback.textContent = 'Paciente cadastrado com sucesso!';
                feedback.style.color = 'green';
                form.reset(); 
                setTimeout(() => {
                    window.location.href = 'Listagem_Paciente.html';
                }, 1500); 

            } else {
                response.json().then(errorData => {
                    let errorMessage = 'Erro ao cadastrar paciente.';
                    if (errorData.errors) {
                        errorMessage += '\nDetalhes: ' + errorData.errors.map(err => `${err.field}: ${err.message}`).join(', ');
                    }
                    feedback.textContent = errorMessage;
                    feedback.style.color = 'red';
                    console.error('Erro detalhado:', errorData);
                }).catch(() => {
                    feedback.textContent = `Erro ${response.status}: Falha na comunicação com a API.`;
                    feedback.style.color = 'red';
                });
            }
        })
        .catch(error => {
            feedback.textContent = 'Erro de conexão com o servidor.';
            feedback.style.color = 'red';
            console.error('Erro de rede:', error);
        });
    });
});