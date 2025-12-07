

document.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const form = document.getElementById('formAtualizarPaciente');

    if (!id) {
        alert('ID do paciente não encontrado na URL.');
        return;
    }


    fetch(`http://localhost:8080/pacientes/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Paciente não encontrado ou erro na API.');
        }
        return response.json();
    })
    .then(paciente => {

        document.getElementById('id').value = paciente.id; 

        document.getElementById('email').value = paciente.email;
        document.getElementById('cpf').value = paciente.cpf;

        document.getElementById('nome').value = paciente.nome;
        document.getElementById('telefone').value = paciente.telefone || '';
    })
    .catch(error => {
        console.error('Erro ao carregar dados do paciente:', error);
        alert(`Erro ao carregar dados: ${error.message}`);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const id = document.getElementById('id').value;
        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;

        const dadosParaAtualizar = {
            id: id,
            nome: nome,
            telefone: telefone
        };

        fetch('http://localhost:8080/pacientes', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosParaAtualizar)
        })
        .then(response => {
            if (response.ok) {
                alert('Dados do paciente atualizados com sucesso!');
                window.location.href = 'Listagem_Paciente.html'; 
            } else if (response.status === 404) {
                alert('Erro: Paciente não encontrado.');
            } else {
                alert('Erro ao atualizar os dados. Verifique o console.');
            }
        })
        .catch(error => {
            console.error('Erro de conexão:', error);
            alert('Erro de conexão com o servidor.');
        });
    });
});