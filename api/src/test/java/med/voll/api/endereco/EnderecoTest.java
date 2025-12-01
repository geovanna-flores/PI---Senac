package med.voll.api.endereco;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class EnderecoTest {

    @Test
    @DisplayName("Deve atualizar apenas o logradouro quando o bairro for nulo")
    void atualizarInformacoesCenario1() {
        // ARRANGE (Configurar)
        DadosEndereco dadosOriginais = new DadosEndereco(
            "Rua A", "Bairro X", "12345678", "Cidade C", "SP", "Apto 1", "100"
        );
        Endereco endereco = new Endereco(dadosOriginais);

        // DTO com informações para atualização (apenas logradouro diferente)
        DadosEndereco dadosAtualizacao = new DadosEndereco(
            "Nova Rua B", null, null, null, null, null, null
        );

        // ACT (Agir)
        endereco.atualizarInformacoes(dadosAtualizacao);

        // ASSERT (Verificar)
        // Verifica se o logradouro foi atualizado
        assertEquals("Nova Rua B", endereco.getLogradouro(), "O logradouro deve ser atualizado.");
        // Verifica se o bairro permaneceu o original (o DTO era nulo)
        assertEquals("Bairro X", endereco.getBairro(), "O bairro não deve ser alterado.");
    }
    
    // Você pode adicionar um segundo teste para validar outro cenário, como a não atualização de dados nulos.
    @Test
    @DisplayName("Não deve alterar nenhuma informação quando o DTO de atualização for totalmente nulo")
    void atualizarInformacoesCenario2() {
        // ARRANGE
        DadosEndereco dadosOriginais = new DadosEndereco(
            "Rua Base", "Bairro Base", "99999999", "Cidade Base", "DF", "Bloco W", "1"
        );
        Endereco endereco = new Endereco(dadosOriginais);
        
        // DTO com todos os campos nulos (simulando uma requisição que só envia o ID)
        DadosEndereco dadosNulos = new DadosEndereco(
            null, null, null, null, null, null, null
        );

        // ACT
        endereco.atualizarInformacoes(dadosNulos);

        // ASSERT
        // Verifica se os campos permaneceram os originais
        assertEquals("Rua Base", endereco.getLogradouro());
        assertEquals("Bairro Base", endereco.getBairro());
    }

}