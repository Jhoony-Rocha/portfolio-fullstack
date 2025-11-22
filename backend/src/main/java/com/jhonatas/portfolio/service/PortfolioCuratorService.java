package com.jhonatas.portfolio.service;

import com.jhonatas.portfolio.domain.model.ProjectShowcase;
import com.jhonatas.portfolio.domain.repository.ProjectShowcaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Serviço responsável pela curadoria e gestão dos projetos do portfólio.
 * 
 * @author Jhonatas Rocha
 */
@Service
@RequiredArgsConstructor
public class PortfolioCuratorService {

    private final ProjectShowcaseRepository repository;

    @Transactional(readOnly = true)
    public List<ProjectShowcase> getFeaturedCollection() {
        return repository.findByIsFeaturedTrue();
    }

    @Transactional(readOnly = true)
    public List<ProjectShowcase> getAllProjects() {
        return repository.findAll();
    }

    @Transactional
    public ProjectShowcase addToCollection(ProjectShowcase newProject) {
        // Aqui poderíamos adicionar validações de negócio futuras
        return repository.save(newProject);
    }
}
