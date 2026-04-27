# InsulinAi — Definição do Projeto

## Visão Geral

**InsulinAi** é um web app responsivo para acompanhamento de glicemia e controle de diabetes. Funciona em desktop e mobile (qualquer tamanho de tela). O acesso é privado — os pacientes só têm acesso aos seus próprios dados.

---

## Usuários

- **Público-alvo:** Pacientes em geral que precisam monitorar glicemia e insulina
- **Quem registra:** O próprio paciente
- **Perfil:** Qualquer pessoa com maturidade digital média para cima (sem necessidade de ser expert em tecnologia)

---

## Funcionalidades

### Registro de dados (digitação manual)
- Glicemia (mg/dL)
- Insulina aplicada (dose e tipo)
- Refeições
- Atividade física
- Sintomas
- Peso

### Alertas e notificações
- Lembrete para medir a glicemia
- Alerta quando valor estiver fora da faixa alvo

### Relatórios
- Gráfico de evolução da glicemia por período
- Exportação/visualização para levar ao médico

---

## MVP — Escopo da Primeira Semana

**Foco:** Funcionalidade de inclusão de valores de insulina.

Entregáveis mínimos para o MVP:
1. Autenticação básica (login/logout com controle interno)
2. Cadastro de registros de insulina (dose, tipo, horário)
3. Listagem dos registros do usuário logado
4. Interface responsiva (mobile e desktop)

Funcionalidades para iterações futuras:
- Registro dos demais dados (glicemia, refeições, atividade, sintomas, peso)
- Alertas e notificações
- Gráficos e relatórios
- Exportação de dados para consulta médica

---

## Requisitos Não-Funcionais

- **Responsividade:** Funciona em qualquer tamanho de tela (mobile-first)
- **Conectividade:** Sempre requer conexão com internet (sem modo offline)
- **Isolamento de dados:** Cada paciente vê somente seus próprios dados
- **Acesso:** Privado — controle de acesso interno (sem cadastro público)

---

## Stack Tecnológica

### Frontend
- **Framework:** Next.js (React) — SSR, roteamento, ótimo suporte mobile
- **Estilização:** Tailwind CSS — responsividade nativa
- **Gráficos:** Recharts — biblioteca React para gráficos de evolução

### Backend / Infraestrutura
- **BaaS:** Supabase — banco de dados (PostgreSQL), autenticação, API REST/Realtime
- **Auth:** Supabase Auth com controle de acesso interno (sem OAuth externo no MVP)

### Deployment (sugestão)
- **Frontend:** Vercel (integração nativa com Next.js)
- **Backend:** Supabase (cloud gerenciado)

---

## Restrições e Decisões

| Decisão | Escolha | Motivo |
|---|---|---|
| Autenticação | Interna (Supabase Auth) | Sem login social no MVP |
| Armazenamento | Supabase | Já definido |
| Offline | Não suportado | Fora do escopo |
| Multi-usuário | Sim, com isolamento total | Privacidade dos dados |
| Entrada de dados | Manual | Sem integração com dispositivos |

---

## Prazo

- **MVP:** 1 semana a partir do início do desenvolvimento
- **Desenvolvedor:** Solo

---

*Arquivo gerado em: 2026-04-26*
