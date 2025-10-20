package com.example.beckendueg.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.beckendueg.model.Gerenciamento;
import com.example.beckendueg.model.*;

@Repository
public interface GerenciamentoRepository extends JpaRepository<Gerenciamento,Long>{
    }
    
