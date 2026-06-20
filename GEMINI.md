# React / Next.js Development Standards

## Core Principles

- Always write production-ready code.
- Prioritize readability, maintainability, scalability, and performance.
- Follow SOLID principles where applicable.
- Avoid code duplication (DRY).
- Keep components small and focused on a single responsibility.
- Prefer composition over inheritance.
- Never use `any` in TypeScript unless absolutely unavoidable.
- Always use strict TypeScript types.
- Write self-documenting code with meaningful names.

---

# Project Structure

src/
├── app/
│ ├── (routes)/
│ ├── layout.tsx
│ └── page.tsx
│
├── components/
│ ├── ui/
│ ├── shared/
│ └── features/
│
├── features/
│ ├── auth/
│ │ ├── api/
│ │ ├── hooks/
│ │ ├── components/
│ │ ├── schemas/
│ │ ├── types/
│ │ └── utils/
│ │
│ └── users/
│
├── services/
│ ├── api-client.ts
│ └── query-client.ts
│
├── hooks/
│
├── lib/
│
├── types/
│
├── constants/
│
├── utils/
│
├── store/
│
├── providers/
│
└── styles/

---

# Component Guidelines

## Good Component Pattern

- One component = one responsibility.
- Keep files under 200-300 lines whenever possible.
- Extract reusable logic into hooks.
- Extract repeated UI into reusable components.

Example:

components/
├── UserCard/
│ ├── UserCard.tsx
│ ├── UserCard.types.ts
│ ├── UserCard.constants.ts
│ └── index.ts

---

# Naming Conventions

## Components

PascalCase

UserCard.tsx
ProjectTable.tsx
CreateTaskDialog.tsx

## Hooks

camelCase with use prefix

useProjects.ts
useCreateTask.ts
useDebounce.ts

## Types

PascalCase

User
Project
TaskResponse

## Constants

UPPER_SNAKE_CASE

MAX_FILE_SIZE
DEFAULT_PAGE_SIZE

---

# React Best Practices

## Prefer Functional Components

```tsx
export function UserCard() {
  return <div>User</div>;
}