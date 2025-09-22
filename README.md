# React Project Initialisation

## Required Setup After Cloning

1. Install **Node.js 18+** (Vite 7 requires modern Node runtimes; Node 20 LTS is recommended).
2. Enable **pnpm** via Corepack if you do not already have it:
   ```bash
   corepack enable
   ```
3. Install project dependencies so workspace tooling can resolve the local TypeScript SDK:
   ```bash
   pnpm install
   ```

## Editor Settings

- **VS Code** (recommended)
  - Install the extensions `esbenp.prettier-vscode` (Prettier) and `dbaeumer.vscode-eslint`.
  - When prompted, trust the workspace so `.vscode/settings.json` can enforce format-on-save and use Prettier as the default formatter.
  - After dependencies finish installing, run `TypeScript: Select TypeScript Version…` from the Command Palette and choose **Use Workspace Version** so the editor uses `node_modules/typescript` as configured in `typescript.tsdk`.
- **Other editors**
  - Use Prettier with the repository `.prettierrc` and run ESLint with the workspace configuration.

## Useful Commands

- `pnpm dev` – start the development server
- `pnpm build` – type-check and bundle for production
- `pnpm preview` – preview the production build locally
- `pnpm lint` – run ESLint across the project
- `pnpm format` – apply Prettier formatting rules
