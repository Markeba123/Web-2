package br.ueg.trindade.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.model.ItemPedido;

public interface ItemPedidoRepository extends JpaRepository<ItemPedido, Long> {
    List<ItemPedido> findByPedidoClienteUsernameOrderByIdDesc(String username);
    List<ItemPedido> findAllByOrderByIdDesc();
}
