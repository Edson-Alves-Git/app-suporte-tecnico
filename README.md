# Stitch - Central de Suporte Integrada 🛠️

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

Uma plataforma premium de gerenciamento de chamados técnicos (Service Desk), projetada para oferecer eficiência, transparência e controle total sobre o ciclo de vida de incidentes de TI e infraestrutura.

## 🚀 Funcionalidades Principais

### 🔐 Controle de Acesso Baseado em Perfis (RBAC)
O sistema possui três níveis de acesso distintos, garantindo que cada colaborador visualize apenas o necessário:
- **Administrador:** Gestão total da plataforma, atribuição de técnicos a chamados e exclusão de registros.
- **Técnico:** Fila de atendimento dedicada, alteração de status de chamados e adição de notas técnicas internas.
- **Usuário:** Abertura simplificada de chamados e acompanhamento em tempo real do progresso.

### 📊 Painéis de Controle (Dashboards)
- **Painel Técnico:** KPIs em tempo real (pendentes, em atendimento, críticos) e fila de atendimento interativa.
- **Painel do Usuário:** Interface focada em experiência do cliente, com destaque para o status das solicitações atuais.

### 💬 Comunicação e Histórico
- **Timeline de Atendimento:** Histórico completo de cada interação no chamado.
- **Notas Internas:** Canal de comunicação exclusivo para técnicos (invisível para o usuário final).
- **Notificações em Tempo Real:** Feedback visual instantâneo para todas as ações críticas via Toast.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Estilização:** Tailwind CSS v4 (Design Moderno & Glassmorphism)
- **Ícones:** Lucide React
- **Gráficos:** Recharts
- **Roteamento:** React Router v7

## 📦 Como Executar o Projeto

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/Edson-Alves-Git/app-suporte-tecnico.git
   ```

2. **Instalar dependências:**
   ```bash
   npm install
   ```

3. **Executar em modo de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Gerar build de produção:**
   ```bash
   npm run build
   ```

## 🔐 Segurança e Boas Práticas
- **Configuração de Ambiente:** Utilização de `.gitignore` robusto para proteção de dados sensíveis.
- **Componentização:** Arquitetura limpa e reutilizável.
- **Persistência Local:** Gerenciamento de estado otimizado com persistência via LocalStorage (pronto para migração para Supabase/Backend real).

## 📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---
Desenvolvido com ❤️ por [Edson Alves](https://github.com/Edson-Alves-Git)
