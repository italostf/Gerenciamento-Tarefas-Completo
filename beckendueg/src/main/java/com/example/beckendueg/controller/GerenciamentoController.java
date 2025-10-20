package com.example.beckendueg.controller;


import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMethod;

import com.example.beckendueg.exception.ResourceNotFoundException;
import com.example.beckendueg.model.*;
import com.example.beckendueg.repository.GerenciamentoRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;




@RestController
@RequestMapping("/api/gerenciamento")
@CrossOrigin(origins = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
public class GerenciamentoController {

    //Cria o repositorio JPA para ser usado aqui no controlador
    @Autowired
    private GerenciamentoRepository autorep;

    @GetMapping//Indica que esse será o nome do endereço a ser chamado
    public List<Gerenciamento> listar(){
        //para chamar o "listar", o endereço completo deverá ser:
        //http://localhost:8080/cgerenciamento/gerenciamento --usando o protocolo http
                                                        
        return autorep.findAll();
    }
    @PostMapping
    public Gerenciamento incluir(@RequestBody Gerenciamento gerenciamento){
        return autorep.save(gerenciamento);
    }
      
    

    @GetMapping("/{id}")
	public ResponseEntity<Gerenciamento> consultar(@PathVariable Long id) {
		
		Gerenciamento auto = autorep.findById(id).orElseThrow(()->
		new ResourceNotFoundException("Tarefa nao encontrada."));
			
		return ResponseEntity.ok(auto);
	}

    @PutMapping("/{id}")
    public ResponseEntity<Gerenciamento> alterar(@PathVariable Long id, @RequestBody Gerenciamento gerenciamento) {
        Gerenciamento auto = autorep.findById(id).orElseThrow(()->
        new ResourceNotFoundException("Tarefa nao encontrada"));
    auto.setCodigo(gerenciamento.getCodigo());
    auto.setTitulo(gerenciamento.getTitulo());
    auto.setDescricao(gerenciamento.getDescricao());
    auto.setDataLimite(gerenciamento.getDataLimite());
    auto.setConcluida(gerenciamento.isConcluida());
    auto.setPrioridade(gerenciamento.getPrioridade());

    Gerenciamento atualizado = autorep.save(auto);
        
        return ResponseEntity.ok(atualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> excluir(@PathVariable Long id){
        
        Gerenciamento auto = autorep.findById(id).orElseThrow(()->
        new ResourceNotFoundException("Tarefa nao encontrada"));
        
        autorep.delete(auto);

        Map<String, Boolean> resposta = new HashMap<>();
        resposta.put("Tarefa excluida com sucesso!", true);
        return ResponseEntity.ok(resposta);

    }


}