You are working on a production-level Next.js application using the App Router, TypeScript, and Redux Toolkit.

Follow this project architecture consistently when creating, moving, or refactoring files.

Project structure:

src/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   │
│   ├── (app)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── profile/
│   │   └── settings/
│   │
│   ├── api/
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── common/
│   ├── helpers/
│   └── layout/
│
├── features/
│   └── <feature-name>/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── schemas/
│       ├── types/
│       └── utils/
│
├── store/
│   ├── store.ts
│   ├── provider.tsx
│   ├── hooks.ts
│   └── rootReducer.ts
│
├── lib/
│   ├── api/
│   ├── auth/
│   └── validations/
│
├── helpers/
├── hooks/
├── constants/
├── config/
├── types/
└── middleware.ts

Rules to follow:

1. Keep `app/` focused on routing, layouts, route-level loading/error files, and route handlers.
2. Do not place large business logic directly inside `page.tsx` or `layout.tsx`.
3. Place feature-specific code inside `features/<feature-name>/`.
4. Feature-specific components belong in:
   `features/<feature>/components/`
5. Feature-specific Redux slices and selectors belong in:
   `features/<feature>/store/`
6. The root `store/` folder is only for Redux infrastructure such as store configuration, provider, root reducer, and typed hooks.
7. Generic reusable UI primitives such as Button, Input, Modal, Select, Tooltip, Skeleton, etc. belong in:
   `components/ui/`
8. Shared application-level components belong in:
   `components/common/`
9. Layout-specific components such as Header, Sidebar, and Footer belong in:
   `components/layout/`
10. React helper components such as PermissionGate, ClientOnly, or ConditionalRender belong in:
    `components/helpers/`
11. Pure reusable helper functions belong in:
    `helpers/`
12. Feature-specific helper functions belong in:
    `features/<feature>/utils/`
13. Generic reusable hooks belong in:
    `hooks/`
14. Feature-specific hooks belong in:
    `features/<feature>/hooks/`
15. Global/shared types belong in:
    `types/`
16. Feature-specific types belong in:
    `features/<feature>/types/`
17. API client setup and low-level shared API logic belong in:
    `lib/api/`
18. Feature-specific API calls belong in:
    `features/<feature>/services/`
19. Avoid creating unnecessary abstractions, folders, or files unless the project actually needs them.
20. Do not move files outside this architecture without a clear reason.
21. Before creating a new file, decide whether it is:
    - route-specific
    - globally reusable
    - feature-specific
    and place it accordingly.
22. Prefer feature ownership over dumping files into global `components`, `helpers`, `hooks`, or `types` folders.
23. Keep route components thin and delegate business logic/UI to feature modules.
24. Keep the root `app/layout.tsx` as a Server Component. If Redux is needed, wrap children with a separate client-side StoreProvider rather than adding `"use client"` to the root layout.
25. The `(auth)` route group is for unauthenticated pages.
26. The `(app)` route group is for authenticated pages sharing the Header + Sidebar + Footer layout.
27. Route groups such as `(auth)` and `(app)` must not appear in the URL.
28. Use TypeScript throughout the project.
29. Use existing project conventions before introducing new ones.
30. When unsure where a file belongs, prefer colocating it with the feature that owns it.

Important:
Do not blindly create every folder in advance. Only create folders when they are needed, but always follow this architecture as the source of truth.

Whenever you generate or refactor code, first inspect the existing repository structure and preserve these conventions.