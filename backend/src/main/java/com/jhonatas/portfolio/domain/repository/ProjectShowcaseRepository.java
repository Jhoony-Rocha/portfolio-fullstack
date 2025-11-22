package com.jhonatas.portfolio.domain.repository;

import com.jhonatas.portfolio.domain.model.ProjectShowcase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectShowcaseRepository extends JpaRepository<ProjectShowcase, String> {

    // Busca apenas os projetos marcados como destaque para a Home Page
    List<ProjectShowcase> findByIsFeaturedTrue();
}
