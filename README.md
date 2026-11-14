# stephenhale.com

Personal website and resume (Winter CMS, PHP 8.5, nginx, MySQL).

## Deploying

The site runs on the DigitalOcean VPS (`skh-prod-web-1`) as the Komodo stack
**`stephenhale-website`**, built from this repo's `main` branch. Pangolin routes
`stephenhale.com` to the nginx container on the `pangolin` Docker network.

1. Edit, commit and push to `main`.
2. In Komodo, open the stack and click **Deploy**. Komodo pulls the repo,
   builds both images and recreates the containers.

The code is baked into the images, so don't edit files on the server: changes
made inside a container are lost on the next deploy.

## Where to edit the resume

The live home page is the "dark terminal" layout:

- `src/themes/website-theme/pages/resume.dark-terminal.htm` (page)
- `src/themes/website-theme/layouts/dark-terminal.htm` (layout)
- `src/themes/website-theme/content/resume-dark-terminal/*.htm` (hero, summary,
  experience, skills, education)
- `src/themes/website-theme/assets/css/dark-terminal.css`

## Secrets

The Winter `.env` settings and the MySQL passwords live in the Komodo stack's
environment, never in Git. Komodo writes them to `.env` next to `compose.yaml`,
and compose mounts that file into the php container.

## Data

- `db_data` volume: the MySQL database (named `stephenhale-website-legacy_db_data`).
- `storage_app` volume: uploads and media (`storage/app`).
