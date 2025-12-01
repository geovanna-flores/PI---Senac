package med.voll.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.web.config.EnableSpringDataWebSupport;

import med.voll.api.endereco.DadosEndereco;
import med.voll.api.endereco.Endereco;
import med.voll.api.medico.DadosAtualizarMedico;
import med.voll.api.medico.DadosCadastroMedico;
import med.voll.api.medico.Especialidade;
import med.voll.api.medico.Medico;

@EnableSpringDataWebSupport(pageSerializationMode = EnableSpringDataWebSupport.PageSerializationMode.VIA_DTO)
@SpringBootApplication
public class ApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApiApplication.class, args);

		System.out.println("\n--- Teste de Domínio Manual (Etapa 6) ---");
        try {
            // 1. Criação de Endereço (usando o Record)
            DadosEndereco dadosEnd = new DadosEndereco("Rua A", "Bairro B", "12345678", "Cidade C", "SP", "Apto 1", "100");
            Endereco endereco = new Endereco(dadosEnd);
            System.out.println("Endereco criado: " + endereco.getLogradouro() + ", " + endereco.getCep());

            // 2. Criação de Médico (usando o Record)
            DadosCadastroMedico dadosMed = new DadosCadastroMedico("Dr. Teste", "teste@voll.med", "123456", Especialidade.CARDIOLOGIA, dadosEnd);
            Medico medico = new Medico(dadosMed);
            System.out.println("Medico criado: " + medico.getNome() + ", Ativo: " + medico.isAtivo());

            // 3. Atualização de Informações (Teste de Lógica de Negócio)
            DadosEndereco dadosAttEnd = new DadosEndereco("Nova Rua", null, null, null, null, null, null);
            DadosAtualizarMedico dadosAttMed = new DadosAtualizarMedico(1L, "Dr. Novo Nome", null, dadosAttEnd);

            medico.atualizarInformacoes(dadosAttMed);
            System.out.println("Medico atualizado: " + medico.getNome());
            System.out.println("Endereço atualizado: " + medico.getEndereco().getLogradouro());

            // 4. Teste de Exclusão (Lógica de Negócio)
            medico.excluir();
            System.out.println("Medico excluído (Lógica): Ativo: " + medico.isAtivo());

        } catch (Exception e) {
            System.err.println("Erro no Teste: " + e.getMessage());
        }
        System.out.println("----------------------------------------\n");
        
    }
	}

