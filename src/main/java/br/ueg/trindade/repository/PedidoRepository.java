package br.ueg.trindade.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.model.Pedido;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findByClienteUsernameOrderByIdDesc(String username);
    List<Pedido> findAllByOrderByIdDesc();
}
