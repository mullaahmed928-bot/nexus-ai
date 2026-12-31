# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Nexus AI backend

The backend uses AWS SAM, API Gateway, and Amazon Bedrock.

1. Configure AWS credentials:
   ```powershell
   aws login
   ```
2. In Amazon Bedrock, enable access to the model configured in `template.yaml` for `eu-north-1`.
3. Build and deploy:
   ```powershell
   sam build --template template.yaml
   sam deploy --config-file samconfig.toml
   ```
4. Copy the `AnalyzeEndpoint` output into `.env`:
   ```text
   VITE_API_URL=https://YOUR_API_ID.execute-api.ap-south-1.amazonaws.com/analyze
   ```
5. Start or build the frontend:
   ```powershell
   npm.cmd run dev
   npm.cmd run build
   ```
