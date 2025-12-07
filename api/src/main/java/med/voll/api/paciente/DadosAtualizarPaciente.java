package med.voll.api.paciente;

import jakarta.validation.constraints.NotNull;
import med.voll.api.endereco.DadosEndereco;

public record DadosAtualizarPaciente(
    @NotNull
    Long id, 
    
    String nome, 
    String telefone, // Adicionado Telefone
    // Email foi removido, pois não pode ser alterado.
    DadosEndereco endereco) {

}