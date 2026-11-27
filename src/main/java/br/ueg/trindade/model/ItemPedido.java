package br.ueg.trindade.model;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

/**
 * Item de um pedido. Referencia exatamente uma arma: de fogo OU branca.
 * As associações não são serializadas; o JSON expõe apenas campos planos
 * (pedidoId, tipoArma, armaId, nomeArma, subtotal) para evitar ciclos.
 */
@Entity
public class ItemPedido {
    public static final String FOGO = "FOGO";
    public static final String BRANCA = "BRANCA";

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JsonIgnore
    private Pedido pedido;

    @ManyToOne
    @JsonIgnore
    private ArmaFogo armaFogo;

    @ManyToOne
    @JsonIgnore
    private ArmaBranca armaBranca;

    private Integer quantidade;

    /** Preço da arma no momento da compra (histórico). */
    private BigDecimal precoUnitario;

    public ItemPedido() {}

    public Long getPedidoId() { return pedido == null ? null : pedido.getId(); }

    public String getTipoArma() {
        return armaFogo != null ? FOGO : (armaBranca != null ? BRANCA : null);
    }

    public Long getArmaId() {
        return armaFogo != null ? armaFogo.getId() : (armaBranca != null ? armaBranca.getId() : null);
    }

    public String getNomeArma() {
        return armaFogo != null ? armaFogo.getNome() : (armaBranca != null ? armaBranca.getNome() : null);
    }

    public BigDecimal getSubtotal() {
        if (precoUnitario == null || quantidade == null) return BigDecimal.ZERO;
        return precoUnitario.multiply(BigDecimal.valueOf(quantidade));
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public Pedido getPedido() { return pedido; }
    public void setPedido(Pedido pedido) { this.pedido = pedido; }
    @JsonIgnore
    public ArmaFogo getArmaFogo() { return armaFogo; }
    public void setArmaFogo(ArmaFogo armaFogo) { this.armaFogo = armaFogo; }
    @JsonIgnore
    public ArmaBranca getArmaBranca() { return armaBranca; }
    public void setArmaBranca(ArmaBranca armaBranca) { this.armaBranca = armaBranca; }
    public Integer getQuantidade() { return quantidade; }
    public void setQuantidade(Integer quantidade) { this.quantidade = quantidade; }
    public BigDecimal getPrecoUnitario() { return precoUnitario; }
    public void setPrecoUnitario(BigDecimal precoUnitario) { this.precoUnitario = precoUnitario; }
}
