package com.jhonatas.portfolio.application.service;

import com.jhonatas.portfolio.application.dto.ContactMessageDTO;
import com.jhonatas.portfolio.domain.model.ContactMessage;
import com.jhonatas.portfolio.domain.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;

    @Transactional
    public void saveContactMessage(ContactMessageDTO dto) {
        log.info("Saving contact message from: {}", dto.getEmail());

        ContactMessage message = ContactMessage.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .message(dto.getMessage())
                .build();

        contactMessageRepository.save(message);

        log.info("Contact message saved successfully");
    }
}
