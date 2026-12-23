<p align="center">
  <!-- We use two SVGs here so that this displays correctly
    on Github. This might not look right in other Markdown previewers. -->
  <img alt="Cypress Real World App Logo" src="./src/svgs/rwa-logo-light.svg#gh-dark-mode-only" />
  <img alt="Cypress Real World App Logo" src="./src/svgs/rwa-logo.svg#gh-light-mode-only" />
</p>

<p align="center">
  <a href="https://cypress.io">
    <img width="140" alt="Cypress Logo" src="./src/svgs/built-by-cypress.svg" />
    </a>
</p>

<p align="center">
   <a href="https://cloud.cypress.io/projects/7s5okt/runs">
    <img src="https://img.shields.io/endpoint?url=https://cloud.cypress.io/badge/detailed/7s5okt/develop&style=flat&logo=cypress" />
  </a>

  <a href="https://codecov.io/gh/cypress-io/cypress-realworld-app">
    <img src="https://codecov.io/gh/cypress-io/cypress-realworld-app/branch/develop/graph/badge.svg" />
  </a>

  <a href="https://percy.io/cypress-io/cypress-realworld-app">
    <img src="https://percy.io/static/images/percy-badge.svg" />
  </a>

   <a href="#contributors-">
    <img src="https://img.shields.io/badge/all_contributors-6-green.svg?style=flat" />
  </a>
</p>

<p align="center">
A payment application to demonstrate <strong>real-world</strong> usage of <a href="https://cypress.io">Cypress</a> testing methods, patterns, and workflows.
</p>

<p align="center">
  <img style='width: 70%' alt="Cypress Real World App" src="./public/img/rwa-readme-screenshot.png" />
</p>

> 💬 **Note from maintainers**
>
> This application is purely for demonstration and educational purposes. Its setup and configuration resemble typical real-world applications, but it's not a full-fledged production system. Use this app to learn, experiment, tinker, and practice application testing with Cypress.
>
> Happy Testing!

---

## Features

🛠 Built with [React][reactjs], [XState][xstate], [Express][express], [lowdb][lowdb], [Material-UI][material-ui] and [TypeScript][typescript]
⚡️ Zero database dependencies
🚀 Full-stack [Express][express]/[React][reactjs] application with real-world features and tests
👮‍♂️ Local Authentication
🔥 Database Seeding with End-to-end Tests
💻 CI/CD + [Cypress Cloud][cypresscloud]

## Getting Started

The Cypress Real-World App (RWA) is a full-stack Express/React application backed by a local JSON database ([lowdb]).

The app is bundled with [example data](./data/database.json) (`data/database.json`) that contains everything you need to start using the app and run tests out-of-the-box.

> 🚩 **Note**
>
> You can login to the app with any of the [example app users](./data/database.json#L2). The default password for all users is `s3cret`.
> Example users can be seen by running `yarn list:dev:users`.

### Prerequisites

This project requires [Node.js](https://nodejs.org/en/) to be installed on your machine. Refer to the [.node-version](./.node-version) file for the exact version.

[Yarn Classic](https://classic.yarnpkg.com/) is also required. Once you have [Node.js](https://nodejs.org/en/) installed, execute the following to install the npm module [yarn](https://www.npmjs.com/package/yarn) (Classic - version 1) globally.

```shell
npm install yarn@1 -g
```

If you have Node.js' experimental [Corepack](https://nodejs.org/dist/latest/docs/api/corepack.html) feature enabled,
then you should skip the step `npm install yarn@1 -g` to install Yarn Classic globally.
The RWA project is locally configured for `Corepack` to use Yarn Classic (version 1).

#### Yarn Modern

**This project is not compatible with [Yarn Modern](https://yarnpkg.com/) (version 2 and later).**

### Installation

To clone the repo to your local system and install dependencies, execute the following commands:

```shell
git clone https://github.com/cypress-io/cypress-realworld-app
cd cypress-realworld-app
yarn
```

#### Mac users with M-series chips will need to prepend `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`.

```shell
PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true yarn install
```

### Run the app

```shell
yarn dev
```

> 🚩 **Note**
>
> The app will run on port `3000` (frontend) and `3001` (API backend) by default. Please make sure there are no other applications or services running on both ports.
> If you want to change the default ports, you can do so by modifying `PORT` and `VITE_BACKEND_PORT` variables in `.env` file.
> However, make sure the modified port numbers in `.env` are not committed into Git since the CI environments still expect the application to run on the default ports.

### Start Cypress

```shell
yarn cypress:open
```

> 🚩 **Note**
>
> If you have changed the default ports, then you need to update Cypress configuration file (`cypress.config.ts`) locally.
> There are three properties that you need to update in `cypress.config.ts`: `e2e.baseUrl`, `expose.apiUrl`, and `expose.codeCoverage.url`.
> The port number in `e2e.baseUrl` corresponds to `PORT` variable in `.env` file. Similarly, the port number in `expose.apiUrl` and `expose.codeCoverage.url` correspond to `VITE_BACKEND_PORT`.
> For example, if you have changed `PORT` to `13000` and `VITE_BACKEND_PORT` to `13001` in `.env` file, then your `cypress.config.ts` should look similar to the following snippet:
>
> ```js
> {
>   expose: {
>     apiUrl: "http://localhost:13001",
>     codeCoverage: {
>       url: "http://localhost:13001/__coverage__"
>     },
>   },
>   e2e: {
>     baseUrl: "http://localhost:13000"
>   }
> }
> ```
>
> Avoid committing the modified `cypress.config.ts` into Git since the CI environments still expect the application to be run on default ports.

## Docker

The application can also be run entirely with Docker. Two images are provided:

- **`Dockerfile.backend`** - the Express/GraphQL API (Node.js 22 + TypeScript), listening on port `3001`.
- **`Dockerfile.frontend`** - the React UI, built with Vite and served by nginx on port `3000`.

[`docker-compose.yml`](./docker-compose.yml) builds and connects both services, publishes them on the same ports used by the local (`yarn dev`) workflow, and gives the backend a persistent named volume for the lowdb JSON database. The [`.dockerignore`](./.dockerignore) file keeps local dependencies, caches, test artifacts and Git metadata out of the build context.

> 🚩 **Note**
>
> The browser calls the backend at `http://localhost:${VITE_BACKEND_PORT}`; this URL is compiled into the frontend bundle at build time. The backend must therefore be published on the host on the same port that is baked into the frontend. Compose does this for you. If you build and run the images manually, pass the same `VITE_BACKEND_PORT` value to both.

### Prerequisites

- [Docker Engine](https://docs.docker.com/engine/install/) 24 or later
- [Docker Compose](https://docs.docker.com/compose/install/) v2 (`docker compose`)

### Quick start

```shell
docker compose up --build
```

Then open:

- Frontend: <http://localhost:3000>
- Backend / health endpoint: <http://localhost:3001/>
- GraphQL Playground: <http://localhost:3001/graphql>

Log in with any user from [`data/database.json`](./data/database.json); the default password is `s3cret`.

To run in the background and manage the stack:

```shell
docker compose up -d --build
docker compose logs -f
docker compose ps
docker compose stop
docker compose start
docker compose down
```

> 🚩 **Note**
>
> `docker compose down -v` also removes the named volume holding the JSON database, resetting all application data to the bundled seed. Plain `docker compose down` keeps your data for the next run.

### Building the images individually

Backend:

```shell
docker build -f Dockerfile.backend -t rwa-backend .
```

Frontend (the backend port is compiled into the bundle, so pass it as a build argument):

```shell
docker build -f Dockerfile.frontend --build-arg VITE_BACKEND_PORT=3001 -t rwa-frontend .
```

Both base images can be overridden:

```shell
docker build -f Dockerfile.backend --build-arg NODE_IMAGE=node:22.20.0-alpine3.21 -t rwa-backend .
docker build -f Dockerfile.frontend --build-arg NGINX_IMAGE=nginx:1.27-alpine -t rwa-frontend .
```

### Running the images without Compose

```shell
docker network create rwa-net
docker run -d --name rwa-backend --network rwa-net \
  -e PORT=3000 -e VITE_BACKEND_PORT=3001 -e NODE_ENV=production \
  -p 3001:3001 -v rwa-data:/app/data rwa-backend
docker run -d --name rwa-frontend --network rwa-net -p 3000:3000 rwa-frontend
```

### Environment configuration

Compose uses the committed [`.env`](./.env) file for variable substitution and passes it to the backend container. Any value can be overridden in `docker-compose.yml`, with a `--build-arg`, or with a shell environment variable.

| Variable                                                         | Used by                 | Default                   | Description                                                                                               |
| ---------------------------------------------------------------- | ----------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `PORT`                                                           | frontend, backend       | `3000`                    | Frontend host port and the browser origin allowed by the backend CORS policy.                             |
| `VITE_BACKEND_PORT`                                              | frontend build, backend | `3001`                    | Host port published for the API and the port the browser calls. Compiled into the frontend at build time. |
| `NODE_ENV`                                                       | backend                 | `production`              | Runtime mode.                                                                                             |
| `PAGINATION_PAGE_SIZE`                                           | backend                 | `10`                      | Number of records returned per API page.                                                                  |
| `SEED_*`                                                         | backend                 | see `.env`                | Seed data generation settings.                                                                            |
| `VITE_AUTH0*`, `VITE_OKTA*`, `VITE_AWS_COGNITO*`, `VITE_GOOGLE*` | frontend, backend       | unset                     | Optional third-party authentication settings described above.                                             |
| `NODE_IMAGE`                                                     | both builds             | `node:22.20.0-alpine3.21` | Node.js base image (matches `.node-version`).                                                             |
| `NGINX_IMAGE`                                                    | frontend build          | `nginx:1.27-alpine`       | Static asset server image.                                                                                |

To change the public ports, edit `PORT` and `VITE_BACKEND_PORT` in `.env`, then rebuild:

```shell
docker compose up -d --build
```

> 🚩 **Note**
>
> `VITE_BACKEND_PORT` is embedded in the frontend JavaScript bundle at build time. You must rebuild the frontend image after changing it; restarting the container alone is not enough.

### Health checks and data persistence

- Every 30 seconds the backend health check requests `GET /` on port `3001`. The frontend waits for the backend to become healthy before it starts (`depends_on: condition: service_healthy`).
- The frontend health check requests the nginx root on port `3000`. nginx falls back to `index.html` for unknown paths so React Router deep links work on a hard refresh.
- `data/database.json` is stored in the named volume `rwa-data`, so transactions and other changes survive container recreation. The volume is initialized from the bundled seed data on first run.
- Both images run their application process as a non-root user where applicable, use pinned base images, and skip the Cypress binary download and Husky hooks during `yarn install`.

### Running Cypress against the containers

Start the stack, then run Cypress on the host as usual:

```shell
docker compose up -d --build
yarn cypress:run
```

The default [`cypress.config.ts`](./cypress.config.ts) uses `http://localhost:3000` and `http://localhost:3001`, which match the published container ports. If you changed the ports, update `e2e.baseUrl`, `expose.apiUrl`, and `expose.codeCoverage.url` as described in [Start Cypress](#start-cypress).

## Tests

| Type      | Location                                 |
| --------- | ---------------------------------------- |
| api       | [cypress/tests/api](./cypress/tests/api) |
| ui        | [cypress/tests/ui](./cypress/tests/ui)   |
| component | [src/(next to component)](./src)         |
| unit      | [`src/__tests__`](./src/__tests__)       |

## Database

- The local JSON database is located in [data/database.json](./data/database.json) and is managed with [lowdb].

- The database is [reseeded](./data/database-seed.json) each time the application is started (via `yarn dev`). Database seeding is done in between each [Cypress End-to-End test](./cypress/tests).

- Updates via the React frontend are sent to the [Express][express] server and handled by a set of [database utilities](backend/database.ts)

- Generate a new database using `yarn db:seed`.

- An [empty database seed](./data/empty-seed.json) is provided along with a script (`yarn start:empty`) to view the application without data.

## Additional NPM Scripts

| Script         | Description                                                                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| dev            | Starts backend in watch mode and frontend                                                                                                                                         |
| dev:coverage   | Starts backend in watch mode and frontend with instrumented code coverage enabled                                                                                                 |
| dev:auth0      | Starts backend in watch mode and frontend; [Uses Auth0 for Authentication](#auth0) > [Read Guide](http://on.cypress.io/auth0)                                                     |
| dev:okta       | Starts backend in watch mode and frontend; [Uses Okta for Authentication](#okta) > [Read Guide](http://on.cypress.io/okta)                                                        |
| dev:cognito    | Starts backend in watch mode and frontend; [Uses Cognito for Authentication](#amazon-cognito) > [Read Guide](http://on.cypress.io/amazon-cognito)                                 |
| dev:google     | Starts backend in watch mode and frontend; [Uses Google for Authentication](#google) > [Read Guide](https://docs.cypress.io/guides/testing-strategies/google-authentication.html) |
| start          | Starts backend and frontend                                                                                                                                                       |
| types          | Validates types                                                                                                                                                                   |
| db:seed        | Generates fresh database seeds for json files in /data                                                                                                                            |
| start:empty    | Starts backend, frontend and Cypress with empty database seed                                                                                                                     |
| tsnode         | Customized ts-node command to get around react-scripts restrictions                                                                                                               |
| list:dev:users | Provides id and username for users in the dev database                                                                                                                            |

For a complete list of scripts see [package.json](./package.json)

## Code Coverage Report

The Cypress Real-World App uses the [@cypress/code-coverage](https://github.com/cypress-io/code-coverage) plugin to generate code coverage reports for the app frontend and backend.

To generate a code coverage report:

1. Start the development server with coverage enabled by running `yarn dev:coverage`.
2. Run `yarn cypress:run --env coverage=true` and wait for the test run to complete.
3. Once the test run is complete, you can view the report at `coverage/index.html`.

## 3rd Party Authentication Providers

Support for 3rd party authentication is available in the application to demonstrate the concepts on logging in with a 3rd party provider.

The app contains different entry points for each provider. There is a separate **index** file for each provider, and to use one, you must replace the current **index.tsx** file with the desired one. The following providers are supported:

- [Auth0](#auth0) (index.auth0.tsx)
- [Okta](#okta) (index.okta.tsx)
- [Amazon Cognito](#amazon-cognito) (index.cognito.tsx)
- [Google](#google) (index.google.tsx)

### Auth0

The [Auth0](https://auth0.com/) tests have been rewritten to take advantage of our [`cy.session`](https://docs.cypress.io/api/commands/session) and [`cy.origin`](https://docs.cypress.io/api/commands/origin) commands.

Prerequisites include an Auth0 account and a Tenant configured for use with a SPA. Environment variables from Auth0 are to be placed in the [.env](./.env). For more details see [Auth0 Application Setup](http://on.cypress.io/auth0#Auth0-Application-Setup) and [Setting Auth0 app credentials in Cypress](http://on.cypress.io/auth0#Setting-Auth0-app-credentials-in-Cypress).

To start the application with Auth0, replace the current **src/index.tsx** file with the **src/index.auth0.tsx** file and start the application with `yarn dev:auth0` and run Cypress with `yarn cypress:open`.

The only passing spec on this branch will be the [auth0 spec](./cypress/tests/ui-auth-providers/auth0.spec.ts); all others will fail. Please note that your test user will need to authorize your Auth0 app before the tests will pass.

### Okta

A [guide has been written with detail around adapting the RWA](http://on.cypress.io/okta) to use [Okta][okta] and to explain the programmatic command used for Cypress tests.

Prerequisites include an [Okta][okta] account and [application configured for use with a SPA][oktacreateapp]. Environment variables from [Okta][okta] are to be placed in the [.env](./.env).

To start the application with Okta, replace the current **src/index.tsx** file with the **src/index.okta.tsx** file and start the application with `yarn dev:okta` and run Cypress with `yarn cypress:open`.

The **only passing spec on this branch** will be the [okta spec](./cypress/tests/ui-auth-providers/okta.spec.ts); all others will fail.

### Amazon Cognito

A [guide has been written with detail around adapting the RWA](http://on.cypress.io/amazon-cognito) to use [Amazon Cognito][cognito] as the authentication solution and to explain the programmatic command used for Cypress tests.

Prerequisites include an [Amazon Cognito][cognito] account. Environment variables from [Amazon Cognito][cognito] are provided by the [AWS Amplify CLI][awsamplify].

- A user pool is required (identity pool is not used here)
  - The user pool must have a hosted UI domain configured, which must:
    - allow callback and sign-out URLs of `http://localhost:3000/`,
    - allow implicit grant Oauth grant type,
    - allow these OpenID Connect scopes:
      - aws.cognito.signin.user.admin
      - email
      - openid
  - The user pool must have an app client configured, with:
    - enabled auth flow `ALLOW_USER_PASSWORD_AUTH`, only for programmatic login flavor of test.
    - The `cy.origin()` flavor of test only requires auth flow `ALLOW_USER_SRP_AUTH`, and does not require `ALLOW_USER_PASSWORD_AUTH`.
  - The user pool must have a user corresponding to the `AWS_COGNITO` env vars mentioned below, and the user's Confirmation Status must be `Confirmed`. If it is `Force Reset Password`, then use a browser to log in once at `http://localhost:3000` while `yarn dev:cognito` is running to reset their password.

The test knobs are in a few places:

- The `.env` file has `VITE_AUTH_TOKEN_NAME` and vars beginning `AWS_COGNITO`. Be careful not to commit any secrets.
- Both `scripts/mock-aws-exports.js` and `scripts/mock-aws-exports-es5.js` must have the same data; only their export statements differ. These files can be edited manually or exported from the amplify CLI.
- `cypress.config.ts` has `cognito_programmatic_login` to control flavor of the test.

To start the application with Cognito, replace the current **src/index.tsx** file with the **src/index.cognito.tsx** file and start the application with `yarn dev:cognito` and run Cypress with `yarn cypress:open`. `yarn dev` may need to have been run once first.

The **only passing spec on this branch** will be the [cognito spec](./cypress/tests/ui-auth-providers/cognito.spec.ts); all others will fail.

### Google

A [guide has been written with detail around adapting the RWA](https://docs.cypress.io/guides/testing-strategies/google-authentication.html) to use [Google][google] as the authentication solution and to explain the programmatic command used for Cypress tests.

Prerequisites include an [Google][google] account. Environment variables from [Google][google] are to be placed in the [.env](./.env).

To start the application with Google, replace the current **src/index.tsx** file with the **src/index.google.tsx** file and start the application with `yarn dev:google` and run Cypress with `yarn cypress:open`.

The **only passing spec** when run with `yarn dev:google` will be the [google spec](./cypress/tests/ui-auth-providers/google.spec.ts); all others will fail.

## License

[![license](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/cypress-io/cypress/blob/master/LICENSE)

This project is licensed under the terms of the [MIT license](/LICENSE).

[reactjs]: https://reactjs.org
[xstate]: https://xstate.js.org
[express]: https://expressjs.com
[lowdb]: https://github.com/typicode/lowdb
[typescript]: https://typescriptlang.org
[cypresscloud]: https://cloud.cypress.io/projects/7s5okt/runs
[material-ui]: https://material-ui.com
[okta]: https://okta.com
[auth0]: https://auth0.com
[oktacreateapp]: https://developer.okta.com/docs/guides/sign-into-spa/react/create-okta-application/
[cognito]: https://aws.amazon.com/cognito
[awsamplify]: https://amplify.aws
[google]: https://google.com

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tr>
    <td align="center"><a href="http://www.kevinold.com"><img src="https://avatars0.githubusercontent.com/u/21967?v=4" width="100px;" alt=""/><br /><sub><b>Kevin Old</b></sub></a></td>
    <td align="center"><a href="https://twitter.com/amirrustam"><img src="https://avatars0.githubusercontent.com/u/334337?v=4" width="100px;" alt=""/><br /><sub><b>Amir Rustamzadeh</b></sub></a></td>
    <td align="center"><a href="https://twitter.com/be_mann"><img src="https://avatars2.githubusercontent.com/u/1268976?v=4" width="100px;" alt=""/><br /><sub><b>Brian Mann</b></sub></a></td>
    <td align="center"><a href="https://glebbahmutov.com/"><img src="https://avatars1.githubusercontent.com/u/2212006?v=4" width="100px;" alt=""/><br /><sub><b>Gleb Bahmutov</b></sub></a></td>
    <td align="center"><a href="http://www.bencodezen.io"><img src="https://avatars0.githubusercontent.com/u/4836334?v=4" width="100px;" alt=""/><br /><sub><b>Ben Hong</b></sub></a></td>
    <td align="center"><a href="https://github.com/davidkpiano"><img src="https://avatars2.githubusercontent.com/u/1093738?v=4" width="100px;" alt=""/><br /><sub><b>David Khourshid</b></sub></a></td>
  </tr>
</table>

<!-- markdownlint-enable -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!!

## Cloud Deployment

The application consists of two services built from the existing Dockerfiles:

- **Backend** (`Dockerfile.backend`): Express/GraphQL API listening on `VITE_BACKEND_PORT` (`3001` by default). The [lowdb] database is a JSON file at `/app/data/database.json` inside the container, so attach persistent storage to keep data across redeploys.
- **Frontend** (`Dockerfile.frontend`): Vite-built React UI served by nginx on port `PORT` (`3000` by default).

> 🚩 **Important architecture note**
>
> The browser calls the backend at `http://localhost:${VITE_BACKEND_PORT}`, and this URL is compiled into the frontend JavaScript bundle at build time (`--build-arg VITE_BACKEND_PORT=3001`). The backend CORS policy allows only `http://localhost:${PORT}` (see [`backend/app.ts`](./backend/app.ts) and [`src/utils/portUtils.ts`](./src/utils/portUtils.ts)). With the unmodified source, expose both services so the browser can reach the backend on `localhost:3001` (publish both ports on the same host, use an SSH/VPN tunnel, or use a client-side port forward), and keep `PORT=3000` and `VITE_BACKEND_PORT=3001` consistent. To serve the app from a public domain without tunnels, change `backendPort` in `src/utils/portUtils.ts` and `corsOption.origin` in `backend/app.ts` before building the frontend and backend images.

`DATABASE_URL` is not used by the shipped application (zero database dependencies); it appears in the environment tables for teams that replace lowdb with an external database.

### Shared environment variables

| Variable                                                         | Used by                 | Default                                        | Description                                                                                                                |
| ---------------------------------------------------------------- | ----------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                                                           | frontend, backend       | `3000`                                         | Frontend host port and the browser origin allowed by backend CORS (`http://localhost:${PORT}`).                            |
| `VITE_BACKEND_PORT`                                              | backend, frontend build | `3001`                                         | Backend listen port and health check port. Compiled into the frontend bundle at build time.                                |
| `NODE_ENV`                                                       | backend                 | `production`                                   | Runtime mode; `test` enables `/testData`, so use `production`.                                                             |
| `PAGINATION_PAGE_SIZE`                                           | backend                 | `10`                                           | Number of records returned per API page.                                                                                   |
| `SEED_*`                                                         | backend                 | see [`.env`](./.env)                           | Seed data generation settings used by `yarn db:seed` and the initial database.                                             |
| `DATABASE_URL`                                                   | optional                | unset                                          | Ignored by lowdb; set only when using an external database backend.                                                        |
| `NODE_IMAGE`, `NGINX_IMAGE`                                      | image builds            | `node:22.20.0-alpine3.21`, `nginx:1.27-alpine` | Build arguments to override base images; `engines.node` requires Node.js 22 or 24.                                         |
| `VITE_AUTH0*`, `VITE_OKTA*`, `VITE_AWS_COGNITO*`, `VITE_GOOGLE*` | frontend, backend       | unset                                          | Optional third-party auth settings described in [3rd Party Authentication Providers](#3rd-party-authentication-providers). |

### AWS (Amazon Web Services)

#### Prerequisites

- AWS account with IAM permissions for EC2, ECR, ECS/Fargate, Elastic Beanstalk, EFS, CloudWatch Logs, and SSM Parameter Store or Secrets Manager.
- [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html), Docker Engine 24+, Docker Compose v2, `jq`, and (for EC2/EB) an SSH key pair.
- A VPC with public subnets, a security group allowing inbound TCP `3000` and `3001` (plus `22` for EC2 SSH), and outbound access to pull images and packages.
- For Elastic Beanstalk: [EB CLI](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb-cli3-install.html) (`pip install awsebcli`).

Configure the CLI and confirm your identity:

```shell
aws configure
aws configure sso
aws sts get-caller-identity
```

#### Environment variables

Set `NODE_ENV=production`, `PORT=3000`, `VITE_BACKEND_PORT=3001`, `PAGINATION_PAGE_SIZE=10`, and the `SEED_*` values from [`.env`](./.env) on the backend runtime. `VITE_BACKEND_PORT=3001` must also be passed as a frontend build argument. `DATABASE_URL` is not required because state lives in `/app/data/database.json`; store any auth secrets in SSM Parameter Store or Secrets Manager instead of `.env`.

#### EC2 deployment with Node.js setup

Launch an Amazon Linux 2023 instance and open the required ports:

```shell
export AWS_REGION=us-east-1
AMI_ID=$(aws ssm get-parameter \
  --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
  --query 'Parameter.Value' --output text)
SG_ID=$(aws ec2 create-security-group \
  --group-name rwa-sg --description "RWA frontend and backend" \
  --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 22 --cidr <YOUR_IP>/32
aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 3000 --cidr 0.0.0.0/0
aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 3001 --cidr 0.0.0.0/0
aws ec2 create-key-pair --key-name rwa-key --query 'KeyMaterial' --output text > rwa-key.pem
chmod 400 rwa-key.pem
INSTANCE_ID=$(aws ec2 run-instances \
  --image-id "$AMI_ID" --instance-type t3.small --key-name rwa-key \
  --security-group-ids "$SG_ID" \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=rwa}]' \
  --query 'Instances[0].InstanceId' --output text)
aws ec2 wait instance-running --instance-ids "$INSTANCE_ID"
PUBLIC_IP=$(aws ec2 describe-instances --instance-ids "$INSTANCE_ID" \
  --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)
```

Install Node.js 22, Yarn Classic, nginx, and build the app on the instance:

```shell
ssh -i rwa-key.pem ec2-user@"$PUBLIC_IP"
sudo dnf install -y git nginx curl
curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash -
sudo dnf install -y nodejs
sudo npm install yarn@1 -g
git clone https://github.com/cypress-io/cypress-realworld-app.git
cd cypress-realworld-app
CYPRESS_INSTALL_BINARY=0 yarn install --frozen-lockfile
yarn build
cd ~
```

Run the backend as a systemd service. Write `/etc/rwa.env` with restricted permissions so secrets are never committed to Git:

```shell
sudo tee /etc/rwa.env >/dev/null <<'EOF'
NODE_ENV=production
PORT=3000
VITE_BACKEND_PORT=3001
PAGINATION_PAGE_SIZE=10
EOF
sudo chmod 600 /etc/rwa.env
sudo tee /etc/systemd/system/rwa-backend.service >/dev/null <<'EOF'
[Unit]
Description=RWA Express/GraphQL backend
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/home/ec2-user/cypress-realworld-app
EnvironmentFile=/etc/rwa.env
ExecStart=/usr/bin/bash -lc 'yarn tsnode:not-instrumented --files backend/app.ts'
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now rwa-backend
```

Serve the built frontend with nginx on port `3000`:

```shell
sudo tee /etc/nginx/conf.d/rwa.conf >/dev/null <<'EOF'
server {
    listen 3000;
    server_name _;
    root /home/ec2-user/cypress-realworld-app/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF
sudo systemctl enable --now nginx
```

#### ECS/Fargate container deployment

Push both images to ECR:

```shell
AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
ECR="$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"
aws ecr create-repository --repository-name rwa-backend
aws ecr create-repository --repository-name rwa-frontend
aws ecr get-login-password --region "$AWS_REGION" | \
  docker login --username AWS --password-stdin "$ECR"
docker build -f Dockerfile.backend -t rwa-backend .
docker build -f Dockerfile.frontend --build-arg VITE_BACKEND_PORT=3001 -t rwa-frontend .
docker tag rwa-backend:latest "$ECR/rwa-backend:latest"
docker tag rwa-frontend:latest "$ECR/rwa-frontend:latest"
docker push "$ECR/rwa-backend:latest"
docker push "$ECR/rwa-frontend:latest"
```

Create an EFS file system for `/app/data` so the lowdb JSON file survives task replacement:

```shell
EFS_ID=$(aws efs create-file-system --performance-mode generalPurpose --encrypted \
  --tags Key=Name,Value=rwa-data --query 'FileSystemId' --output text)
aws efs create-mount-target --file-system-id "$EFS_ID" \
  --subnet-id subnet-xxxxxxxx --security-groups sg-xxxxxxxx
```

Create a cluster and register a task definition with both containers in the same `awsvpc` task (so the frontend bundle's `localhost:3001` calls reach the backend):

```shell
aws ecs create-cluster --cluster-name rwa
aws logs create-log-group --log-group-name /ecs/rwa
```

Save this as `task-definition.json` and replace the placeholder account, region, subnet, and EFS IDs:

```json
{
  "family": "rwa",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "1024",
  "memory": "2048",
  "executionRoleArn": "arn:aws:iam::ACCOUNT_ID:role/ecsTaskExecutionRole",
  "volumes": [
    {
      "name": "rwa-data",
      "efsVolumeConfiguration": {
        "fileSystemId": "fs-xxxxxxxx",
        "transitEncryption": "ENABLED"
      }
    }
  ],
  "containerDefinitions": [
    {
      "name": "backend",
      "image": "ACCOUNT_ID.dkr.ecr.REGION.amazonaws.com/rwa-backend:latest",
      "essential": true,
      "portMappings": [{ "containerPort": 3001, "protocol": "tcp" }],
      "environment": [
        { "name": "NODE_ENV", "value": "production" },
        { "name": "PORT", "value": "3000" },
        { "name": "VITE_BACKEND_PORT", "value": "3001" },
        { "name": "PAGINATION_PAGE_SIZE", "value": "10" }
      ],
      "mountPoints": [{ "sourceVolume": "rwa-data", "containerPath": "/app/data" }],
      "healthCheck": {
        "command": [
          "CMD-SHELL",
          "node -e \"require('http').get('http://127.0.0.1:3001/', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))\""
        ],
        "interval": 30,
        "timeout": 5,
        "retries": 3,
        "startPeriod": 30
      },
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/rwa",
          "awslogs-region": "REGION",
          "awslogs-stream-prefix": "backend"
        }
      }
    },
    {
      "name": "frontend",
      "image": "ACCOUNT_ID.dkr.ecr.REGION.amazonaws.com/rwa-frontend:latest",
      "essential": true,
      "portMappings": [{ "containerPort": 3000, "protocol": "tcp" }],
      "dependsOn": [{ "containerName": "backend", "condition": "HEALTHY" }],
      "healthCheck": {
        "command": ["CMD-SHELL", "wget -q -O /dev/null http://127.0.0.1:3000/ || exit 1"],
        "interval": 30,
        "timeout": 5,
        "retries": 3,
        "startPeriod": 10
      },
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/rwa",
          "awslogs-region": "REGION",
          "awslogs-stream-prefix": "frontend"
        }
      }
    }
  ]
}
```

Register and start the service:

```shell
aws ecs register-task-definition --cli-input-json file://task-definition.json
aws ecs create-service \
  --cluster rwa --service-name rwa --task-definition rwa \
  --desired-count 1 --launch-type FARGATE \
  --health-check-grace-period-seconds 60 \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxxxxxxx],securityGroups=[sg-xxxxxxxx],assignPublicIp=ENABLED}"
```

Attach a Network Load Balancer with listeners on `3000` and `3001` targeting the matching task ports (or an ALB with two target groups), keeping backend replicas at `1` because lowdb has a single-writer JSON file.

#### Elastic Beanstalk deployment option

Elastic Beanstalk on Amazon Linux 2 supports multi-container deployments from [`docker-compose.yml`](./docker-compose.yml):

```shell
eb init -p "Docker running on 64bit Amazon Linux 2" rwa --region us-east-1
eb create rwa-prod --single-instance --instance-type t3.small
eb setenv NODE_ENV=production PORT=3000 VITE_BACKEND_PORT=3001 PAGINATION_PAGE_SIZE=10
eb deploy
eb status
eb health
```

For the EB Compose v1 runtime, change `depends_on` in `docker-compose.yml` to `- backend` (the `condition: service_healthy` form is not supported), and mount EFS for `/app/data` via `.ebextensions` if data must survive instance replacement.

#### Health check and verification

```shell
curl -fsS http://<HOST>:3001/
curl -fsS http://<HOST>:3001/graphql
curl -fsS http://<HOST>:3000/
aws ecs describe-services --cluster rwa --services rwa \
  --query 'services[0].{desired:desiredCount,running:runningCount,status:status}'
aws logs tail /ecs/rwa --follow
```

A healthy backend returns `Cypress Realworld App - backend` on `GET /`; the frontend returns the React `index.html`. Log in with any user from [`data/database.json`](./data/database.json) using password `s3cret`.

#### Troubleshooting

- **Task stops with EACCES on `/app/data/database.json`**: the backend container runs as the `node` user (UID `1000`). Create an EFS access point with POSIX user/group `1000:1000` and root directory `/data`, or `chown` the mount once before starting.
- **Frontend loads but API calls fail**: confirm `VITE_BACKEND_PORT` was passed at frontend build time and that port `3001` is reachable from the browser at `localhost:3001`; check that CORS allows `http://localhost:3000`.
- **ECS health checks fail while logs show the server starting**: `backend/app.ts` uses `detect-port`; if `3001` is occupied the API binds a different port. Increase `startPeriod`/`--health-check-grace-period-seconds` and verify no other process uses `3001`.
- **Data resets after an EB/ECS deploy**: the lowdb file is ephemeral unless EFS is mounted at `/app/data`.
- **`yarn install` fails on EC2 with a Node version error**: install Node 22 (see [`.node-version`](./.node-version)) and Yarn Classic (`yarn@1`), not Yarn Modern.

### GCP (Google Cloud Platform)

#### Prerequisites

- Google Cloud project with billing enabled and IAM roles for Artifact Registry Writer, Cloud Run Admin, Kubernetes Engine Admin, and Service Account User.
- [gcloud CLI](https://cloud.google.com/sdk/docs/install) and Docker Engine 24+. For GKE, install `kubectl` with `gcloud components install kubectl`.

Enable the APIs and authenticate:

```shell
gcloud auth login
gcloud config set project <PROJECT_ID>
gcloud services enable run.googleapis.com artifactregistry.googleapis.com \
  cloudbuild.googleapis.com container.googleapis.com filestore.googleapis.com
```

#### Environment variables

Use `NODE_ENV=production`, `PORT=3000`, `VITE_BACKEND_PORT=3001`, `PAGINATION_PAGE_SIZE=10`, and the `SEED_*` values from [`.env`](./.env). Pass `VITE_BACKEND_PORT=3001` as a Docker build argument for the frontend. `DATABASE_URL` is not needed for the lowdb-backed app; store optional auth secrets in Secret Manager and inject them with `--set-secrets` or Kubernetes `secretKeyRef`.

#### Cloud Run deployment

Create an Artifact Registry repository and push both images:

```shell
export REGION=us-central1 PROJECT_ID=$(gcloud config get-value project)
gcloud artifacts repositories create rwa --repository-format=docker --location="$REGION"
gcloud auth configure-docker "$REGION-docker.pkg.dev"
docker build -f Dockerfile.backend -t "$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-backend:latest" .
docker build -f Dockerfile.frontend --build-arg VITE_BACKEND_PORT=3001 \
  -t "$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-frontend:latest" .
docker push "$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-backend:latest"
docker push "$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-frontend:latest"
```

For persistent lowdb storage, create a Filestore NFS share and a Serverless VPC Access connector, then deploy the backend with a single instance:

```shell
gcloud compute networks vpc-access connectors create rwa-connector \
  --region="$REGION" --network=default --range=10.8.0.0/28
gcloud filestore instances create rwa-fs --location="$REGION" \
  --tier=basic --file-share=name=rwa,capacity=1Gi --network=name=default
FILESTORE_IP=$(gcloud filestore instances describe rwa-fs --location="$REGION" \
  --format='value(networks.ipAddresses[0])')
gcloud run deploy rwa-backend \
  --image="$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-backend:latest" \
  --region="$REGION" --port=3001 \
  --min-instances=1 --max-instances=1 \
  --vpc-connector=rwa-connector \
  --add-volume=name=rwa-data,type=nfs,server="$FILESTORE_IP",path=/rwa \
  --add-volume-mount=volume=rwa-data,mount-path=/app/data \
  --set-env-vars=NODE_ENV=production,PORT=3000,VITE_BACKEND_PORT=3001,PAGINATION_PAGE_SIZE=10 \
  --allow-unauthenticated
```

Deploy the frontend (nginx listens on hardcoded port `3000`, so `--port=3000` is required):

```shell
gcloud run deploy rwa-frontend \
  --image="$REGION-docker.pkg.dev/$PROJECT_ID/rwa/rwa-frontend:latest" \
  --region="$REGION" --port=3000 --allow-unauthenticated
```

Use `--no-allow-unauthenticated` with IAM authentication for private environments. Cloud Run does not let two services share `localhost`; if you change the frontend to call the backend's Cloud Run URL, also update `corsOption.origin` in `backend/app.ts` and rebuild both images.

#### GKE deployment

Create a cluster and fetch credentials:

```shell
gcloud container clusters create-auto rwa --region="$REGION"
gcloud container clusters get-credentials rwa --region="$REGION"
```

Save the following as `k8s.yaml`, replacing `PROJECT_ID` with your project, and apply it:

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: rwa-data
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: rwa-backend
spec:
  replicas: 1
  selector:
    matchLabels:
      app: rwa-backend
  template:
    metadata:
      labels:
        app: rwa-backend
    spec:
      securityContext:
        fsGroup: 1000
      containers:
        - name: backend
          image: us-central1-docker.pkg.dev/PROJECT_ID/rwa/rwa-backend:latest
          ports:
            - containerPort: 3001
          env:
            - name: NODE_ENV
              value: production
            - name: PORT
              value: "3000"
            - name: VITE_BACKEND_PORT
              value: "3001"
            - name: PAGINATION_PAGE_SIZE
              value: "10"
          volumeMounts:
            - name: rwa-data
              mountPath: /app/data
          readinessProbe:
            httpGet:
              path: /
              port: 3001
            initialDelaySeconds: 10
            periodSeconds: 30
          livenessProbe:
            httpGet:
              path: /
              port: 3001
            initialDelaySeconds: 30
            periodSeconds: 30
      volumes:
        - name: rwa-data
          persistentVolumeClaim:
            claimName: rwa-data
---
apiVersion: v1
kind: Service
metadata:
  name: rwa-backend
spec:
  type: LoadBalancer
  selector:
    app: rwa-backend
  ports:
    - port: 3001
      targetPort: 3001
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: rwa-frontend
spec:
  replicas: 1
  selector:
    matchLabels:
      app: rwa-frontend
  template:
    metadata:
      labels:
        app: rwa-frontend
    spec:
      containers:
        - name: frontend
          image: us-central1-docker.pkg.dev/PROJECT_ID/rwa/rwa-frontend:latest
          ports:
            - containerPort: 3000
          readinessProbe:
            httpGet:
              path: /
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 30
          livenessProbe:
            httpGet:
              path: /
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 30
---
apiVersion: v1
kind: Service
metadata:
  name: rwa-frontend
spec:
  type: LoadBalancer
  selector:
    app: rwa-frontend
  ports:
    - port: 3000
      targetPort: 3000
```

```shell
kubectl apply -f k8s.yaml
kubectl rollout status deployment/rwa-backend
kubectl rollout status deployment/rwa-frontend
kubectl get pods,svc
```

#### Health check and verification

```shell
BACKEND_URL=$(gcloud run services describe rwa-backend --region="$REGION" --format='value(status.url)')
FRONTEND_URL=$(gcloud run services describe rwa-frontend --region="$REGION" --format='value(status.url)')
curl -fsS "$BACKEND_URL/"
curl -fsS "$FRONTEND_URL/"
gcloud run services describe rwa-backend --region="$REGION"
kubectl logs -l app=rwa-backend --tail=100
```

For GKE, use the `EXTERNAL-IP` values from `kubectl get svc` with `curl -fsS http://<EXTERNAL-IP>:3001/` and `curl -fsS http://<EXTERNAL-IP>:3000/`. Both images include container `HEALTHCHECK` definitions matching these probes.

#### Troubleshooting

- **Cloud Run container fails to start with "failed to listen on port 8080"**: the backend reads `VITE_BACKEND_PORT` (not Cloud Run's `PORT`), and nginx listens on `3000`. Deploy with `--port=3001` for the backend and `--port=3000` for the frontend.
- **Multiple Cloud Run or GKE backend replicas lose or conflict on data**: lowdb writes to a single JSON file. Use `--min-instances=1 --max-instances=1` on Cloud Run and `replicas: 1` on GKE.
- **GKE pod in `CrashLoopBackOff` with EACCES on `/app/data`**: `securityContext.fsGroup: 1000` grants the `node` user access to the PVC; verify the StorageClass supports `fsGroup` (GKE Autopilot's `standard-rwo` does).
- **Image pull denied on GKE**: grant the cluster service account Artifact Registry Reader (`gcloud projects add-iam-policy-binding`) or create the cluster with `--scopes=https://www.googleapis.com/auth/cloud-platform`.
- **403 from Cloud Run**: add `--allow-unauthenticated` or include an identity token (`curl -H "Authorization: Bearer $(gcloud auth print-identity-token)"`).

### Azure (Microsoft Azure)

#### Prerequisites

- Azure subscription with Contributor permissions on a resource group and `AcrPush` on the registry.
- [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli), Docker Engine 24+, Docker Compose v2, and `kubectl` (`az aks install-cli` for AKS).
- Globally unique names for the Container Registry, App Service apps, and storage account.

Authenticate and create a resource group plus Azure Container Registry:

```shell
az login
az account set --subscription <SUBSCRIPTION_ID>
export RG=rwa-rg LOCATION=eastus REGISTRY=rwaregistryYOURUNIQUE
az group create --name "$RG" --location "$LOCATION"
az acr create --resource-group "$RG" --name "$REGISTRY" --sku Basic
az acr update --name "$REGISTRY" --admin-enabled true
az acr login --name "$REGISTRY"
```

#### Environment variables

Configure `NODE_ENV=production`, `PORT=3000`, `VITE_BACKEND_PORT=3001`, `PAGINATION_PAGE_SIZE=10`, and the `SEED_*` values from [`.env`](./.env) as App Service application settings or Kubernetes environment variables. Pass `VITE_BACKEND_PORT=3001` when building the frontend image. `DATABASE_URL` is not consumed by the lowdb app; use Azure Key Vault and Key Vault references for optional auth secrets.

#### App Service deployment

Build and push both images to ACR:

```shell
docker build -f Dockerfile.backend -t "$REGISTRY.azurecr.io/rwa-backend:latest" .
docker build -f Dockerfile.frontend --build-arg VITE_BACKEND_PORT=3001 \
  -t "$REGISTRY.azurecr.io/rwa-frontend:latest" .
docker push "$REGISTRY.azurecr.io/rwa-backend:latest"
docker push "$REGISTRY.azurecr.io/rwa-frontend:latest"
ACR_USER=$(az acr credential show --name "$REGISTRY" --query username -o tsv)
ACR_PASS=$(az acr credential show --name "$REGISTRY" --query 'passwords[0].value' -o tsv)
```

Create a Linux App Service plan and the backend Web App. `WEBSITES_PORT` tells App Service which container port to proxy to:

```shell
az appservice plan create --name rwa-plan --resource-group "$RG" --sku B1 --is-linux
az webapp create --resource-group "$RG" --plan rwa-plan --name rwa-backend-unique \
  --deployment-container-image-name "$REGISTRY.azurecr.io/rwa-backend:latest"
az webapp config container set --resource-group "$RG" --name rwa-backend-unique \
  --container-image-name "$REGISTRY.azurecr.io/rwa-backend:latest" \
  --docker-registry-server-url "https://$REGISTRY.azurecr.io" \
  --docker-registry-server-user "$ACR_USER" \
  --docker-registry-server-password "$ACR_PASS"
az webapp config appsettings set --resource-group "$RG" --name rwa-backend-unique \
  --settings WEBSITES_PORT=3001 NODE_ENV=production PORT=3000 \
    VITE_BACKEND_PORT=3001 PAGINATION_PAGE_SIZE=10
```

Mount an Azure Files share at `/app/data` for database persistence:

```shell
STORAGE=rwastorageYOURUNIQUE
az storage account create --name "$STORAGE" --resource-group "$RG" --location "$LOCATION" --sku Standard_LRS
az storage share create --name rwa-data --account-name "$STORAGE"
STORAGE_KEY=$(az storage account keys list --account-name "$STORAGE" --resource-group "$RG" \
  --query '[0].value' -o tsv)
az webapp config storage-account add --resource-group "$RG" --name rwa-backend-unique \
  --custom-id rwa-data --storage-type AzureFiles --share-name rwa-data \
  --account-name "$STORAGE" --access-key "$STORAGE_KEY" --mount-path /app/data
az resource update --resource-group "$RG" --name rwa-backend-unique/config/web \
  --resource-type "Microsoft.Web/sites/config" --set healthCheckPath="/" alwaysOn=true
```

Create the frontend Web App:

```shell
az webapp create --resource-group "$RG" --plan rwa-plan --name rwa-frontend-unique \
  --deployment-container-image-name "$REGISTRY.azurecr.io/rwa-frontend:latest"
az webapp config container set --resource-group "$RG" --name rwa-frontend-unique \
  --container-image-name "$REGISTRY.azurecr.io/rwa-frontend:latest" \
  --docker-registry-server-url "https://$REGISTRY.azurecr.io" \
  --docker-registry-server-user "$ACR_USER" \
  --docker-registry-server-password "$ACR_PASS"
az webapp config appsettings set --resource-group "$RG" --name rwa-frontend-unique \
  --settings WEBSITES_PORT=3000
az resource update --resource-group "$RG" --name rwa-frontend-unique/config/web \
  --resource-type "Microsoft.Web/sites/config" --set healthCheckPath="/" alwaysOn=true
```

For production, prefer ACR managed identity (`az webapp identity assign` plus an `AcrPull` role assignment) over the registry admin account.

#### AKS deployment

Create a cluster attached to ACR and deploy the same `k8s.yaml` used for GKE, replacing the image references with `$REGISTRY.azurecr.io/rwa-backend:latest` and `$REGISTRY.azurecr.io/rwa-frontend:latest`:

```shell
az aks create --resource-group "$RG" --name rwa-aks --node-count 2 \
  --enable-managed-identity --attach-acr "$REGISTRY" --generate-ssh-keys
az aks get-credentials --resource-group "$RG" --name rwa-aks
kubectl apply -f k8s.yaml
kubectl rollout status deployment/rwa-backend
kubectl rollout status deployment/rwa-frontend
kubectl get pods,svc
```

On AKS, the default `ReadWriteOnce` PVC works with `replicas: 1`; for multiple replicas use an Azure Files `StorageClass` with `ReadWriteMany` and set `securityContext.fsGroup: 1000` so the `node` user can write `database.json`.

#### Health check and verification

```shell
curl -fsS https://rwa-backend-unique.azurewebsites.net/
curl -fsS https://rwa-backend-unique.azurewebsites.net/graphql
curl -fsS https://rwa-frontend-unique.azurewebsites.net/
az webapp log tail --resource-group "$RG" --name rwa-backend-unique
kubectl logs -l app=rwa-backend --tail=100
```

For AKS, use the `EXTERNAL-IP` of each LoadBalancer Service with `curl -fsS http://<EXTERNAL-IP>:3001/` and `curl -fsS http://<EXTERNAL-IP>:3000/`.

#### Troubleshooting

- **App Service returns 500.30 or "Container didn't respond to HTTP pings"**: verify `WEBSITES_PORT=3001` on the backend and `WEBSITES_PORT=3000` on the frontend; nginx does not read `PORT`.
- **403 on ACR image pull in AKS**: confirm `--attach-acr` (or create an `AcrPull` role assignment for the kubelet identity) and check `kubectl describe pod` for `ImagePullBackOff`.
- **Backend cannot write `/app/data/database.json` on Azure Files**: Azure Files mounts as root by default; set `fsGroup: 1000` or grant UID `1000` write access to the share.
- **App idle after 20 minutes on a Consumption/Free plan**: use a Basic or higher plan with `alwaysOn=true` so the lowdb-backed API stays warm.
- **Frontend loads but API requests fail**: confirm the public frontend origin is allowed by `corsOption.origin` and that the browser can reach the backend on `localhost:3001` as compiled into the frontend bundle.

### General container-based deployment

#### Prerequisites

- [Docker Engine](https://docs.docker.com/engine/install/) 24 or later, [Docker Compose](https://docs.docker.com/compose/install/) v2 (`docker compose`), and `git`.
- At least 2 GB of free RAM, ~2 GB of disk for dependencies and images, and free host ports `3000` and `3001`.
- An account on your chosen container registry (Docker Hub, GHCR, ECR, Artifact Registry, or ACR).

#### Environment variables

Set `NODE_ENV=production`, `PORT=3000`, `VITE_BACKEND_PORT=3001`, `PAGINATION_PAGE_SIZE=10`, and the `SEED_*` values from [`.env`](./.env). `VITE_BACKEND_PORT` is a build argument for `Dockerfile.frontend` and a runtime environment variable for `Dockerfile.backend`. `DATABASE_URL` has no effect on the shipped lowdb database.

#### Build the images with the existing Dockerfiles

This repository does not have a single root `Dockerfile`; it provides [`Dockerfile.backend`](./Dockerfile.backend) and [`Dockerfile.frontend`](./Dockerfile.frontend):

```shell
git clone https://github.com/cypress-io/cypress-realworld-app
cd cypress-realworld-app
docker build -f Dockerfile.backend -t rwa-backend .
docker build -f Dockerfile.frontend --build-arg VITE_BACKEND_PORT=3001 -t rwa-frontend .
```

Override the pinned base images if needed:

```shell
docker build -f Dockerfile.backend --build-arg NODE_IMAGE=node:22.20.0-alpine3.21 -t rwa-backend .
docker build -f Dockerfile.frontend --build-arg NGINX_IMAGE=nginx:1.27-alpine -t rwa-frontend .
```

Run the images manually with a shared Docker network and a named volume for the JSON database:

```shell
docker network create rwa-net
docker run -d --name rwa-backend --network rwa-net \
  -e PORT=3000 -e VITE_BACKEND_PORT=3001 -e NODE_ENV=production \
  -p 3001:3001 -v rwa-data:/app/data rwa-backend
docker run -d --name rwa-frontend --network rwa-net -p 3000:3000 rwa-frontend
```

#### Local testing with Docker Compose

[`docker-compose.yml`](./docker-compose.yml) builds both images, publishes ports `3000` and `3001`, and mounts `rwa-data:/app/data`:

```shell
docker compose up -d --build
docker compose logs -f
docker compose ps
```

Open <http://localhost:3000> and <http://localhost:3001/>, or run Cypress against the containers with `yarn cypress:run`. Use `docker compose down` to stop while keeping the database volume, or `docker compose down -v` to reset all data to the bundled seed.

#### Container registry options

| Registry                  | Login                                                                                                                 | Push example                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Docker Hub                | `docker login`                                                                                                        | `docker tag rwa-backend:latest <USER>/rwa-backend:latest && docker push <USER>/rwa-backend:latest`                      |
| GitHub Container Registry | `echo "$GITHUB_TOKEN" \| docker login ghcr.io -u <USER> --password-stdin`                                             | `docker tag rwa-frontend:latest ghcr.io/<OWNER>/rwa-frontend:latest && docker push ghcr.io/<OWNER>/rwa-frontend:latest` |
| AWS ECR                   | `aws ecr get-login-password \| docker login --username AWS --password-stdin <ACCOUNT>.dkr.ecr.<REGION>.amazonaws.com` | `docker push <ACCOUNT>.dkr.ecr.<REGION>.amazonaws.com/rwa-backend:latest`                                               |
| Google Artifact Registry  | `gcloud auth configure-docker <REGION>-docker.pkg.dev`                                                                | `docker push <REGION>-docker.pkg.dev/<PROJECT>/rwa/rwa-backend:latest`                                                  |
| Azure Container Registry  | `az acr login --name <REGISTRY>`                                                                                      | `docker push <REGISTRY>.azurecr.io/rwa-backend:latest`                                                                  |

Use immutable version tags (for example, the Git SHA) instead of `latest` in production deployments.

#### Environment variable best practices

- Never commit secrets to `.env`; the committed [`.env`](./.env) contains only defaults and test seed settings. Inject credentials from a secret manager at deploy time and rotate them regularly.
- Distinguish build-time from runtime variables: `VITE_BACKEND_PORT` and any `VITE_*` auth settings are embedded in the frontend bundle by `yarn build`, so changing them requires an image rebuild. `NODE_ENV`, `PORT`, `PAGINATION_PAGE_SIZE`, and `SEED_*` can be changed at container start.
- Keep `PORT` and `VITE_BACKEND_PORT` aligned between the frontend build, the backend runtime, the load balancer, and the CORS origin.
- Mount persistent storage on `/app/data` and run a single backend replica, since lowdb writes to one JSON file.
- Keep the pinned `NODE_IMAGE` and `NGINX_IMAGE` base images (or upgrade both together), and run containers as the non-root `node` user configured in `Dockerfile.backend`.

#### Health check and verification

Both Dockerfiles define `HEALTHCHECK` directives: the backend requests `GET /` on `VITE_BACKEND_PORT` every 30 seconds (expecting HTTP `200` and `Cypress Realworld App - backend`), and the frontend requests nginx on port `3000`.

```shell
curl -fsS http://localhost:3001/
curl -fsS http://localhost:3000/
docker inspect --format '{{.State.Health.Status}}' rwa-backend
docker inspect --format '{{.State.Health.Status}}' rwa-frontend
```

#### Troubleshooting

- **Port already in use**: stop other services on `3000`/`3001` or change `PORT` and `VITE_BACKEND_PORT` in `.env`, then rebuild with `docker compose up -d --build`.
- **Frontend shows a blank page or API errors**: `VITE_BACKEND_PORT` is compiled into the bundle; rebuild the frontend image after changing it, and make sure the backend is published on that same port.
- **Database changes disappear after restart**: avoid ephemeral container filesystems; use the `rwa-data` volume in Compose or a mounted EFS/PVC/Azure Files/NFS share in the cloud.
- **CORS errors from a custom domain**: `backend/app.ts` only allows `http://localhost:${PORT}`; update `corsOption.origin` for your domain and rebuild the backend.
- **`yarn install` fails or takes too long in a custom build**: ensure the build uses Node 22 (see `.node-version`), Yarn Classic, `--frozen-lockfile`, `CYPRESS_INSTALL_BINARY=0`, and `HUSKY=0` as in the provided Dockerfiles.
