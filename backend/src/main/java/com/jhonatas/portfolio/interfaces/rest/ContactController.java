package com.jhonatas.portfolio.interfaces.rest;

import com.jhonatas.portfolio.application.dto.ContactMessageDTO;
import com.jhonatas.portfolio.application.service.ContactMessageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contact")
@RequiredArgsConstructor
@Tag(name = "Contact", description = "Contact form endpoints")
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactMessageService contactMessageService;

    @PostMapping
    @Operation(summary = "Send contact message", description = "Submit a contact form message")
    public ResponseEntity<String> sendMessage(@Valid @RequestBody ContactMessageDTO dto) {
        contactMessageService.saveContactMessage(dto);
        return ResponseEntity.ok("Mensagem enviada com sucesso!");
    }
}
