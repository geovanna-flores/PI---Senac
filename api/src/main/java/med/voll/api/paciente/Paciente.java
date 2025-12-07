package med.voll.api.paciente;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import med.voll.api.endereco.Endereco;

@Table(name = "pacientes")
@Entity(name = "Paciente")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")

public class Paciente {
    
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String email;
    private String telefone;
    private String cpf;
    private boolean ativo;
    @Embedded
    private Endereco endereco;

    

    public Paciente(DadosCadastroPaciente dados) {
        this.ativo = true;
        this.nome = dados.nome();
        this.email = dados.email();
        this.telefone = dados.telefone();
        this.cpf = dados.cpf();
        this.endereco = new Endereco(dados.endereco());
    }

    public void atualizarInformacoes(DadosAtualizarPaciente dados_att) {
        if (dados_att.nome() != null) {
            this.nome = dados_att.nome();
        }
        if (dados_att.telefone() != null) { // CRÍTICO: Atualizar o telefone
            this.telefone = dados_att.telefone();
        }
        // Se a regra for permitir alterar Endereço (embora não esteja no seu Front-end)
        if (dados_att.endereco() != null) {
             this.endereco.atualizarInformacoes(dados_att.endereco());
        }
        // Email e CPF não são atualizados, o que está correto.
    }

    public void excluir() {
        this.ativo = false;
    }
    
}
