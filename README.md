# stephenhale.com

Source for [stephenhale.com](https://stephenhale.com), a personal website and
resume built on Winter CMS.

## Stack

- **Winter CMS** (Laravel-based PHP CMS), in `src/`
- **PHP 8.5** (php-fpm, Alpine) with the `pdo_mysql`, `zip` and `gd` extensions
- **nginx 1.28** serving static files and passing PHP requests to php-fpm
- **MySQL 9.6**
- **Docker Compose** to build and run all three

The pages are flat files in the theme (no page content is stored in the
database), and the theme's CSS and JS are plain files with no build step.

## Repo layout

```
compose.yaml          php, nginx and mysql services
Dockerfile            php-fpm image: installs Composer deps and bakes in src/
Dockerfile.nginx      nginx image: bakes in src/ and the nginx config
.docker/
  entrypoint.sh       php start-up: runs migrations, then starts php-fpm
  nginx/conf.d/       nginx server config (allow-list of public files)
src/                  the Winter CMS app
  themes/website-theme/
    pages/            resume.dark-terminal.htm (the home page)
    layouts/          dark-terminal.htm
    content/          resume-dark-terminal/*.htm (hero, summary, experience,
                      skills, education)
    assets/css/       dark-terminal.css and older stylesheets
  resume.pdf          downloadable resume
  og-image.png        link-preview image
archive/              old pages taken off the site, kept for reference
```

### Archive

`archive/` holds pages that were removed from the site (`/resume-old`,
`/finance-calculator`, `/experiment/es6-snake`, `/solar/calculator`), with the
layouts, partials and content only they used and rendered HTML snapshots. It
sits outside `src/`, so none of it is built into the images. See
[`archive/README.md`](archive/README.md) to restore a page.

Earlier versions of the site are kept on `archive/*` branches:

| Branch | Contents |
|---|---|
| `archive/bitbucket-2013` | 2013 version |
| `archive/github-2015` | 2015 version |
| `archive/laravel-2017-nas` | 2017 Laravel 5.5 rewrite |
| `archive/node-2021-nas` | 2021 Node version |
| `archive/octobercms-droplet-nas` | October CMS version |
| `archive/nas-snapshot-brix` | uncommitted changes from an older working copy |

## Running locally

Requires Docker with the Compose plugin.

1. **Create the Docker network.** `compose.yaml` attaches every service to an
   external network named `pangolin`, so it has to exist first:

   ```sh
   docker network create pangolin
   ```

2. **Create `.env`** in the repo root, starting from Winter's example file:

   ```sh
   cp src/.env.example .env
   ```

   Compose reads this file twice: it fills in `MYSQL_ROOT_PASSWORD` and
   `MYSQL_PASSWORD` for the mysql service, and it is mounted read-only into the
   php container as Winter's `.env`. See [Configuration](#configuration) for
   what to set.

3. **Publish a port.** No service publishes a port in `compose.yaml`. Add one
   in a `compose.override.yaml` (Compose picks it up automatically):

   ```yaml
   services:
     nginx:
       ports:
         - "8080:80"
   ```

4. **Build and start:**

   ```sh
   docker compose up -d --build
   ```

   php waits for MySQL's health check, then runs `php artisan migrate` and
   `php artisan october:migrate` before starting php-fpm.

5. **Open the site.** nginx only serves the site for the host name
   `stephenhale.com`; any other host (including `localhost`) hits the default
   server block, which redirects to `stephenhale.com`. Either point
   `stephenhale.com` at `127.0.0.1` in your hosts file and open
   `http://stephenhale.com:8080`, or test with a Host header:

   ```sh
   curl -H 'Host: stephenhale.com' http://localhost:8080/
   ```

The code is baked into both images (there's no bind mount), so rebuild with
`docker compose up -d --build` after changing anything in `src/` or `.docker/`.

## Configuration

All settings come from environment variables in the root `.env` file, which is
git-ignored. Never commit it.

MySQL (used by the `mysql` service):

| Variable | Purpose |
|---|---|
| `MYSQL_ROOT_PASSWORD` | MySQL root password (also used by the health check) |
| `MYSQL_PASSWORD` | password for the `app_user` account |

The database name (`app`) and user (`app_user`) are fixed in `compose.yaml`.

Winter CMS (read by the php container; the full list is in
`src/.env.example` and `src/config/`):

| Variable | Purpose |
|---|---|
| `APP_KEY` | encryption key, 32 bytes, e.g. `base64:` followed by the output of `openssl rand -base64 32` |
| `APP_URL` | the site's base URL |
| `APP_ENV`, `APP_DEBUG` | environment name and debug mode |
| `ACTIVE_THEME` | `website-theme` |
| `BACKEND_URI` | path of the Winter admin backend |
| `DB_CONNECTION` | `mysql` |
| `DB_HOST` | `mysql` (the compose service name) |
| `DB_PORT` | `3306` |
| `DB_DATABASE` | `app` |
| `DB_USERNAME` | `app_user` |
| `DB_PASSWORD` | same value as `MYSQL_PASSWORD` |
| `MAIL_*` | outgoing mail settings, if needed |

## Building

```sh
docker compose build
```

This builds two images:

- `stephenhale-website-php:local` from `Dockerfile`: PHP 8.5 php-fpm, Composer
  2.9, `composer install --no-dev`, and `src/` owned by `www-data`.
- `stephenhale-website-nginx:local` from `Dockerfile.nginx`: nginx with `src/`
  (for static assets) and `.docker/nginx/conf.d/nginx.conf`.

The `package.json` and webpack files in `src/` come with Winter CMS itself and
aren't part of the image build.

## Data

Two named volumes hold everything that isn't in Git:

- `db_data`: the MySQL database
- `storage_app`: uploads and media (`src/storage/app`), shared read-write with
  php and read-only with nginx

## Notes for editing

- `src/resume.pdf` is the public resume; regenerate it when the resume content
  changes.
- nginx serves only the files and folders listed in
  `.docker/nginx/conf.d/nginx.conf`; everything else goes to `index.php`. Add
  any new root-level public file there.
