package com.example.demo;

public class Inimigo {
    private Long id;
    private String nome;
    private String fraqueza;

    public Inimigo(Long id, String nome, String fraqueza) {
        this.id = id;
        this.nome = nome;
        this.fraqueza = fraqueza;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getFraqueza() { return fraqueza; }
    public void setFraqueza(String fraqueza) { this.fraqueza = fraqueza; }
}