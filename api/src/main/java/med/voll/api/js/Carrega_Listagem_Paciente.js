
function inativarPaciente(id) {
    if (confirm(`Tem certeza que deseja inativar o paciente com ID ${id}?`)) {
        fetch(`http://localhost:8080/pacientes/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (response.ok || response.status === 204) {
                alert(`Paciente ID ${id} inativado com sucesso.`);
                window.location.reload(); 
            } else if (response.status === 404) {
                alert('Erro: Paciente não encontrado (ID inválido).');
            } else {
                response.text().then(text => alert(`Erro ao inativar o paciente: ${text}`));
            }
        })
        .catch(error => {
            console.error('Erro de conexão ou requisição:', error);
            alert('Erro de conexão com o servidor ao tentar inativar.');
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    fetch('http://localhost:8080/pacientes?ativo=true&size=10', { 
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro ao buscar lista de pacientes.');
        }
        return response.json();
    })
    .then(data => {
        const tabela = document.getElementById('listaPacientes');
        tabela.innerHTML = ''; 

        data.content.forEach(paciente => { 
            const linha = `
                <tr>
                    <td>${paciente.nome}</td>
                    <td>${paciente.email}</td>
                    <td>${paciente.cpf}</td>
                    <td>
                        <a href="Atualizar_Paciente.html?id=${paciente.id}" class="btn-acao btn-editar">Editar</a>
                        <button class="btn-acao btn-inativar" onclick="inativarPaciente(${paciente.id})">Inativar</button>
                    </td>
                </tr>
            `;
            tabela.innerHTML += linha;
        });

        if (data.content.length === 0) {
            tabela.innerHTML = '<tr><td colspan="4">Nenhum paciente ativo encontrado.</td></tr>';
        }

    })
    .catch(error => console.error('Erro ao carregar lista:', error));
});