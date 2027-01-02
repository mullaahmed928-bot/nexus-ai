# Nexus AI

Nexus AI helps turn a software idea into a practical project blueprint. It includes a React dashboard, saved projects, architecture and risk views, and an AWS serverless backend design using Amazon Bedrock.

## Live preview

- App: https://mullaahmed928-bot.github.io/nexus-ai/
- Interactive sample: https://mullaahmed928-bot.github.io/nexus-ai/?demo=1

Open the sample link, choose AI Analyzer in the app navigation, describe an idea, and select Generate demo blueprint. Demo mode creates an illustrative result in the browser. It does not call Amazon Bedrock or AWS. Saved sample projects stay in that browser's local storage.

The public preview is hosted by GitHub Pages. The AWS backend is not deployed yet, so the standard analyzer cannot make live AI requests.

## Judge quick start

Run the project and open `http://localhost:5173/?demo=1` to enter the complete sample walkthrough. The bundled SkillBridge blueprint demonstrates the analyzer, saved projects, architecture, roadmap, and risk views without sending a request to AWS. It is labeled as sample content so it cannot be mistaken for a live Bedrock response.

The live AI path requires the AWS backend described below. A public AWS URL and a completed Bedrock request have not been verified yet.

## Features

- Turn an idea into a structured blueprint with a problem, solution, target users, technology stack, architecture, development strategy, risks, and MVP features.
- Save and reopen projects in the current browser.
- Explore saved projects through Architecture, Roadmap, and Risk Radar views.
- Search saved projects by name, category, status, or idea.
- Use a clearly labeled demo preview when no live AI endpoint is configured.

Saved projects use browser `localStorage`; they are not synced between browsers or devices.

## Architecture

```mermaid
flowchart LR
  User --> Web["React + Vite frontend"]
  Web -->|POST /analyze| API["Amazon API Gateway HTTP API"]
  API --> Lambda["AWS Lambda"]
  Lambda --> Bedrock["Amazon Bedrock Converse API"]
  Web -->|Save projects| Local["Browser localStorage"]
  Web -.->|Judge preview| Demo["Bundled sample blueprint"]
```

## Technology

- Frontend: React and Vite
- Backend: AWS Lambda on Node.js 24
- API: Amazon API Gateway HTTP API
- AI: Amazon Bedrock Converse API
- Infrastructure: AWS SAM
- Target AWS region: ap-south-1

## Run locally

Prerequisites: Node.js and npm.

    npm.cmd install
    npm.cmd run dev

The bundled sample walkthrough works without AWS. Live AI analysis requires `VITE_API_URL` to point to a deployed API endpoint. Create a local `.env.local` file (ignored by Git) containing:

    VITE_API_URL=https://YOUR_API_ID.execute-api.ap-south-1.amazonaws.com/analyze

Restart Vite after changing environment variables.

## AWS backend deployment

The backend is prepared in the repository, but it has not been deployed. AWS CLI authentication succeeded earlier, while CloudFormation reported OptInRequired in ap-south-1. This is an AWS account or service activation issue; AWS credits do not automatically enable a service. Deployment can continue after AWS account activation and access to CloudFormation, S3, Lambda, API Gateway, and the Bedrock inference profile are available.

Prerequisites:

- An activated AWS account with access to CloudFormation, S3, Lambda, API Gateway, and Amazon Bedrock in `ap-south-1`.
- AWS CLI credentials for that account and AWS SAM CLI.
- Access to the `apac.amazon.nova-micro-v1:0` Bedrock inference profile from `ap-south-1`.

From the repository root, build and deploy with:

    sam build --template-file template.yaml
    sam deploy --config-file samconfig.toml

After a successful deployment, retrieve the API endpoint from the stack outputs and configure VITE_API_URL for the frontend build. Do not put AWS credentials in this repository.

The SAM configuration sets the stack name to `nexus-ai` and Region to `ap-south-1`. The template uses the APAC Nova Micro inference profile by default. After a successful deployment, retrieve the analysis endpoint:

```powershell
aws cloudformation describe-stacks --stack-name nexus-ai --region ap-south-1 --query "Stacks[0].Outputs[?OutputKey=='AnalyzeEndpoint'].OutputValue" --output text
```

The default API origin is `http://localhost:5173`, which is suitable for local development. To host the frontend publicly, use the Amplify steps below, then redeploy the backend with the Amplify app URL as `AllowedOrigin`.

## Host the frontend with AWS Amplify

1. In the AWS Amplify console, create a web app and connect the public GitHub repository `mullaahmed928-bot/nexus-ai` on the `main` branch. Amplify uses the checked-in `amplify.yml` to install dependencies and build the Vite app.
2. In the Amplify app's environment variables, set `VITE_API_URL` to the `AnalyzeEndpoint` output from the SAM stack. Save and redeploy the frontend.
3. Copy the deployed Amplify URL. From the repository root, update API Gateway CORS to allow that exact URL:

   ```powershell
   sam deploy --config-file samconfig.toml --parameter-overrides "ParameterKey=AllowedOrigin,ParameterValue=https://YOUR_APP.amplifyapp.com"
   ```

   Replace the example with your Amplify app origin, without a trailing slash. The API response also uses this origin setting.
4. Open the Amplify URL and use the analyzer. Keep `VITE_API_URL` set to the API's `AnalyzeEndpoint`; do not put AWS credentials or Bedrock keys in the frontend.

For local development, set the returned API URL as `VITE_API_URL` in `.env.local`, then build the frontend:

```powershell
npm.cmd run build
```

The production frontend files are generated in `dist/`. A successful local build does not deploy the frontend or backend.

## Validate

```powershell
npm.cmd run lint
npm.cmd run build
sam validate --lint --template-file template.yaml
```

GitHub Actions also runs the frontend lint and production build for pushes and pull requests.

## Deployment status

The repository contains the frontend, Lambda handler, SAM backend template, Amplify build configuration, automated frontend checks, and a labeled sample walkthrough for review. A live AWS deployment, public frontend URL, and end-to-end Bedrock request have not been verified. AWS deployment requires an activated account and access to the services and inference profile listed above.

The SAM template adds stage-level HTTP API throttling (5 steady requests per second, burst 20). This is a best-effort guardrail, not authentication or a hard cost ceiling. A public demo should also use origin restrictions, AWS Budgets, and Bedrock usage monitoring. `amplify.yml` configures static frontend hosting.
