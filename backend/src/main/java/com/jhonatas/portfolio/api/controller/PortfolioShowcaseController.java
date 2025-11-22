package com.jhonatas.portfolio.api.controller;

import com.jhonatas.portfolio.domain.model.ProjectShowcase;
import com.jhonatas.portfolio.service.PortfolioCuratorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/showcase")
@RequiredArgsConstructor
@Tag(name = "Vitrine de Projetos", description = "Endpoints para gestão e exibição dos projetos do portfólio")
@CrossOrigin(origins = "*") // Permite que o Next.js acesse a API
public class PortfolioShowcaseController {

    private final PortfolioCuratorService curatorService;

    @GetMapping("/featured")
    @Operation(summary = "Listar Destaques", description = "Retorna a coleção de projetos marcados como destaque para a Home Page.")
    public ResponseEntity<List<ProjectShowcase>> getFeaturedProjects() {
        return ResponseEntity.ok(curatorService.getFeaturedCollection());
    }

    @GetMapping
    @Operation(summary = "Listar Todos", description = "Retorna o catálogo completo de projetos do portfólio.")
    public ResponseEntity<List<ProjectShowcase>> getAllProjects() {
        return ResponseEntity.ok(curatorService.getAllProjects());
    }

    @PostMapping
    @Operation(summary = "Adicionar Projeto", description = "Cadastra um novo projeto na vitrine.")
    public ResponseEntity<ProjectShowcase> addProject(@RequestBody ProjectShowcase project) {
        ProjectShowcase savedProject = curatorService.addToCollection(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProject);
    }
}
