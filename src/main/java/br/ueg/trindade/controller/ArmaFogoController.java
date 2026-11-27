package br.ueg.trindade.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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

import br.ueg.trindade.model.ArmaFogo;
import br.ueg.trindade.service.ArmaFogoService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/armas-fogo")
@CrossOrigin(origins = "http://localhost:5173")
public class ArmaFogoController {
    private final ArmaFogoService service;

    public ArmaFogoController(ArmaFogoService service) {
        this.service = service;
    }

    @GetMapping
    public List<ArmaFogo> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public ArmaFogo buscar(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ArmaFogo criar(@Valid @RequestBody ArmaFogo armaFogo) {
        return service.criar(armaFogo);
    }

    @PutMapping("/{id}")
    public ArmaFogo atualizar(@PathVariable Long id, @Valid @RequestBody ArmaFogo armaFogo) {
        return service.atualizar(id, armaFogo);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
