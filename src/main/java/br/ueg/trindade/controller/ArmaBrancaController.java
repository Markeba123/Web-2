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

import br.ueg.trindade.model.ArmaBranca;
import br.ueg.trindade.service.ArmaBrancaService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/armas-brancas")
@CrossOrigin(origins = "http://localhost:5173")
public class ArmaBrancaController {
    private final ArmaBrancaService service;

    public ArmaBrancaController(ArmaBrancaService service) {
        this.service = service;
    }

    @GetMapping
    public List<ArmaBranca> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public ArmaBranca buscar(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ArmaBranca criar(@Valid @RequestBody ArmaBranca armaBranca) {
        return service.criar(armaBranca);
    }

    @PutMapping("/{id}")
    public ArmaBranca atualizar(@PathVariable Long id, @Valid @RequestBody ArmaBranca armaBranca) {
        return service.atualizar(id, armaBranca);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
