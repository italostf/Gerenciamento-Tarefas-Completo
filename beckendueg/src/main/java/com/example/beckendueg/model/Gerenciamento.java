package com.example.beckendueg.model;


import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="gerenciamento")
public class Gerenciamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long codigo;
    
    @Column(name="titulo")
        private String titulo;

    @Column(name="descricao")
        private String descricao;

    @Column(name="dataLimite")
        private LocalDate dataLimite;

    @Column(name="concluida")
        private boolean concluida;

    @Column(name="prioridade")
        private int prioridade;

    
    //contrutor padrão
    public Gerenciamento() {
        super();
    }

    public Gerenciamento(Long codigo, String titulo, String descricao, LocalDate dataLimite, boolean concluida,
            int prioridade) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataLimite = dataLimite;
        this.concluida = concluida;
        this.prioridade = prioridade;
    }

    public Long getCodigo() {
        return codigo;
    }

    public void setCodigo(Long codigo) {
        this.codigo = codigo;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public LocalDate getDataLimite() {
        return dataLimite;
    }

    public void setDataLimite(LocalDate dataLimite) {
        this.dataLimite = dataLimite;
    }

    public boolean isConcluida() {
        return concluida;
    }

    public void setConcluida(boolean concluida) {
        this.concluida = concluida;
    }

    public int getPrioridade() {
        return prioridade;
    }

    public void setPrioridade(int prioridade) {
        this.prioridade = prioridade;
    } 
}

