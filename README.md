# Nexus AI

Nexus AI turns a software idea into a structured project blueprint with Amazon Bedrock. It includes a React dashboard for creating and exploring projects, plus an AWS Lambda API for AI analysis.

## Features

- Generate a blueprint with a problem statement, solution, target users, technology stack, AWS architecture, implementation roadmap, risks, and MVP features.
- Save and reopen analyzed projects in the browser.
- Explore saved blueprints in Architecture, Roadmap, and Risk Radar.
- Search projects by name, category, status, or idea.

Saved projects use browser `localStorage`; they are not synced between browsers or devices.

## Architecture

```mermaid
flowchart LR
  User --> Web["React + Vite frontend"]
  Web -->|POST /analyze| API["Amazon API Gateway HTTP API"]
  API --> Lambda["AWS Lambda"]
  Lambda --> Bedrock["Amazon Bedrock Converse API"]
  Web -->|Save projects| Local["Browser localStorage"]
```

## Technology

- Frontend: React and Vite
- Backend: AWS Lambda on Node.js 24
- API: Amazon API Gateway HTTP API
- AI: Amazon Bedrock Converse API
- Infrastructure: AWS SAM
- Selected AWS Region: `ap-south-1`

## Run locally

Prerequisites: Node.js and npm.

```powershell
npm.cmd install
npm.cmd run dev
```

The frontend can run without the AI backend, but AI analysis requires `VITE_API_URL` to point to a deployed API endpoint. Create a local `.env.local` file (ignored by Git) containing:

```text
VITE_API_URL=https://YOUR_API_ID.execute-api.ap-south-1.amazonaws.com/analyze
```

Restart the Vite server after changing environment variables.

## Deploy the backend

Prerequisites:

- An activated AWS account with access to CloudFormation, S3, Lambda, API Gateway, and Amazon Bedrock in `ap-south-1`.
- AWS CLI credentials for that account and AWS SAM CLI.
- Access to the `apac.amazon.nova-micro-v1:0` Bedrock inference profile from `ap-south-1`.

Build and deploy the SAM application from the repository root:

```powershell
sam build --template-file template.yaml
sam deploy --config-file samconfig.toml
```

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

## Deployment status

The repository contains the frontend, Lambda handler, SAM backend template, and Amplify build configuration. A live AWS deployment, public frontend URL, and end-to-end Bedrock request have not been verified. AWS deployment requires an activated account and access to the services and inference profile listed above.

The SAM template adds stage-level HTTP API throttling (5 steady requests per second, burst 20). This is a best-effort guardrail, not authentication or a hard cost ceiling. A public demo should also use origin restrictions, AWS Budgets, and Bedrock usage monitoring. `amplify.yml` configures static frontend hosting.
