package br.ueg.trindade.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.dto.ItemPedidoRequest;
import br.ueg.trindade.model.ItemPedido;
import br.ueg.trindade.service.ItemPedidoService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/itens-pedido")
@CrossOrigin(origins = "http://localhost:5173")
public class ItemPedidoController {
    private final ItemPedidoService service;

    public ItemPedidoController(ItemPedidoService service) {
        this.service = service;
    }

    @GetMapping
    public List<ItemPedido> listar(Authentication auth) {
        return service.listar(auth);
    }

    @GetMapping("/{id}")
    public ItemPedido buscar(@PathVariable Long id, Authentication auth) {
        return service.buscarPorId(id, auth);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ItemPedido criar(@Valid @RequestBody ItemPedidoRequest request, Authentication auth) {
        return service.criar(request, auth);
    }

    @PutMapping("/{id}")
    public ItemPedido atualizar(@PathVariable Long id, @Valid @RequestBody ItemPedidoRequest request,
                                Authentication auth) {
        return service.atualizar(id, request, auth);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id, Authentication auth) {
        service.excluir(id, auth);
    }
}
