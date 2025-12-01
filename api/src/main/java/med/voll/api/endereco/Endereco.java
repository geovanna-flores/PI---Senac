package med.voll.api.endereco;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Embeddable
@Getter
@NoArgsConstructor
@AllArgsConstructor

public class Endereco {
    private String logradouro;
    private String bairro;
    private String cep;
    private String numero;
    private String complemento;
    private String cidade;
    private String uf;

    public Endereco(DadosEndereco dados) {
        this.logradouro = dados.logradouro();
        this.bairro = dados.bairro();
        this.cep = dados.cep();
        this.numero = dados.numero();
        this.complemento = dados.complemento();
        this.cidade = dados.cidade();
        this.uf = dados.uf();
    }

    public void atualizarInformacoes(DadosEndereco dados_att) {
        if(dados_att.logradouro() != null) {
            this.logradouro = dados_att.logradouro();
        }

        if(dados_att.bairro() != null) {
            this.bairro = dados_att.bairro();
        }

        if(dados_att.cep() != null) {
            this.cep = dados_att.cep();
        }

        if(dados_att.numero() != null) {
            this.numero = dados_att.numero();
        }

        if(dados_att.complemento() != null) {
            this.complemento = dados_att.complemento();
        }

        if(dados_att.cidade() != null) {
            this.cidade = dados_att.cidade();
        }

        if(dados_att.uf() != null) {
            this.uf = dados_att.uf();
        }
    }
}
