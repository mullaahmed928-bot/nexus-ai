# Nexus AI

Nexus AI helps turn a software idea into a practical project blueprint. It includes a React dashboard, saved projects, architecture and risk views, and an AWS serverless backend design using Amazon Bedrock.

## Live preview

- App: https://mullaahmed928-bot.github.io/nexus-ai/
- Interactive sample: https://mullaahmed928-bot.github.io/nexus-ai/?demo=1

Open the sample link, choose AI Analyzer in the app navigation, describe an idea, and select Generate demo blueprint. Demo mode creates an illustrative result in the browser. It does not call Amazon Bedrock or AWS. Saved sample projects stay in that browser's local storage.

The public preview is hosted by GitHub Pages. The AWS backend is not deployed yet, so the standard analyzer cannot make live AI requests.

## Features

- Turn an idea into a structured blueprint with a problem, solution, target users, technology stack, architecture, development strategy, risks, and MVP features.
- Save and reopen projects in the current browser.
- Explore saved projects through Architecture, Roadmap, and Risk Radar views.
- Search saved projects by name, category, status, or idea.
- Use a clearly labeled demo preview when no live AI endpoint is configured.

Saved projects use browser localStorage; they are not synced between browsers or devices.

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

For an interactive local demo, add ?demo=1 to the local Vite URL. Without demo mode, live analysis requires VITE_API_URL to point to a deployed API endpoint. Create an ignored local .env.local file with:

    VITE_API_URL=https://YOUR_API_ID.execute-api.ap-south-1.amazonaws.com/analyze

Restart Vite after changing environment variables.

## AWS backend deployment

The backend is prepared in the repository, but it has not been deployed. AWS CLI authentication succeeded earlier, while CloudFormation reported OptInRequired in ap-south-1. This is an AWS account or service activation issue; AWS credits do not automatically enable a service. Deployment can continue after AWS account activation and access to CloudFormation, S3, Lambda, API Gateway, and the Bedrock inference profile are available.

The target model profile is apac.amazon.nova-micro-v1:0 in ap-south-1. From the repository root, build and deploy with:

    sam build --template-file template.yaml
    sam deploy --config-file samconfig.toml

After a successful deployment, retrieve the API endpoint from the stack outputs and configure VITE_API_URL for the frontend build. Do not put AWS credentials in this repository.

## Submission status

- Source code: public in this GitHub repository.
- GitHub Pages preview: public.
- Interactive sample blueprint: available at the demo preview link above.
- AWS-hosted frontend, deployed API, and real Bedrock request: not yet available because the AWS account/service activation error blocks deployment.
