
function inativarMedico(id) {
    if (confirm(`Tem certeza que deseja inativar o médico com ID ${id}?`)) {
        fetch(`http://localhost:8080/medicos/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (response.ok || response.status === 204) {
                alert(`Médico ID ${id} inativado com sucesso.`);
                window.location.reload(); 
            } else if (response.status === 404) {
                alert('Erro: Médico não encontrado. Verifique o ID.');
            } else {
                response.text().then(text => alert(`Erro ao inativar o médico: ${text}`));
            }
        })
        .catch(error => {
            console.error('Erro de conexão:', error);
            alert('Erro de conexão com o servidor ao tentar inativar.');
        });
    }
}



document.addEventListener('DOMContentLoaded', () => {
    fetch('http://localhost:8080/medicos?ativo=true&size=10', { 
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        const tabela = document.getElementById('listaMedicos');
        tabela.innerHTML = ''; 

        data.content.forEach(medico => { 
            const linha = `
                <tr>
                    <td>${medico.nome}</td>
                    <td>${medico.email}</td>
                    <td>${medico.crm}</td>
                    <td>${medico.especialidade}</td>
                    <td>
                        <a href="Atualizar_Medico.html?id=${medico.id}" class="btn-acao btn-editar">Editar</a>
                        <button class="btn-acao btn-inativar" onclick="inativarMedico(${medico.id})">Inativar</button>
                    </td>
                </tr>
            `;
            tabela.innerHTML += linha;
        });
    })
    .catch(error => console.error('Erro ao carregar lista:', error));
});