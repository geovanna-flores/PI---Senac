document.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        alert('ID do médico não encontrado na URL.');
        return;
    }

    fetch(`http://localhost:8080/medicos/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Médico não encontrado.');
        }
        return response.json();
    })
    .then(medico => {

        document.getElementById('email').value = medico.email;
        document.getElementById('crm').value = medico.crm;
        document.getElementById('especialidade').value = medico.especialidade;

        document.getElementById('nome').value = medico.nome;
        document.getElementById('telefone').value = medico.telefone || ''; 
        document.getElementById('id').value = id;
        
    })
    .catch(error => {
        console.error('Erro ao carregar dados do médico:', error);
        alert(`Erro ao carregar dados: ${error.message}`);
    });



const form = document.getElementById('formAtualizarMedico');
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

    fetch('http://localhost:8080/medicos', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosParaAtualizar)
    })
    .then(response => {
        if (response.ok) {
            alert('Dados do médico atualizados com sucesso!');

            window.location.href = 'index.html'; 
        } else if (response.status === 404) {
            alert('Erro: Médico não encontrado. Verifique o ID.');
        } else {
            alert('Erro ao atualizar os dados.');
        }
    })
    .catch(error => {
        console.error('Erro de conexão:', error);
        alert('Erro de conexão com o servidor.');
    });
});

});