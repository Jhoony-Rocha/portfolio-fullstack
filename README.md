# Portfolio Fullstack - Jhonatas Rocha

Portfólio pessoal desenvolvido com Next.js 14 (frontend) e Java Spring Boot (backend), apresentando uma experiência cinematográfica única com scroll interativo e animações suaves.

## 🚀 Tecnologias

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **Shadcn/ui** - Componentes UI

### Backend
- **Java 17** - Linguagem
- **Spring Boot 3.2.3** - Framework
- **PostgreSQL** - Banco de dados
- **Docker** - Containerização
- **Swagger** - Documentação API

## 📦 Estrutura do Projeto

```
portfolio-jhonatas/
├── frontend/          # Aplicação Next.js
│   ├── src/
│   │   ├── app/      # App Router (páginas)
│   │   ├── components/
│   │   ├── lib/      # Utilitários
│   │   └── types/    # TypeScript types
│   └── package.json
│
├── backend/          # API Spring Boot
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── compose.yaml  # Docker Compose (PostgreSQL)
│
└── README.md
```

## 🛠️ Como Rodar

### Backend

```bash
cd backend
docker-compose up -d  # Inicia PostgreSQL
mvn spring-boot:run   # Inicia API (porta 8080)
```

### Frontend

```bash
cd frontend
npm install
npm run dev          # Inicia Next.js (porta 3000)
```

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **Swagger:** http://localhost:8080/swagger-ui.html

## 📝 Features

- ✅ Experiência cinematográfica com scroll interativo
- ✅ Scroll snap para melhor UX
- ✅ Animações otimizadas com Framer Motion
- ✅ API REST com Spring Boot
- ✅ Banco de dados PostgreSQL
- ✅ Documentação Swagger
- ✅ TypeScript em todo frontend
- ✅ Design responsivo

## 👨‍💻 Autor

**Jhonatas Rocha**
- GitHub: [@Jhoony-Rocha](https://github.com/Jhoony-Rocha)
- LinkedIn: [jhonatas-rocha](https://linkedin.com/in/jhonatas-rocha)

## 📄 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.
