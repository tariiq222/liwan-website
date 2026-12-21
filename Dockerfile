# Static build of the site, served by nginx.
FROM node:22 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Public Cloudflare Turnstile site key (never the secret) and product app origin. Astro reads
# them at build time, so Openship must pass them as build arguments; without the site key the
# contact form is built disabled.
ARG PUBLIC_TURNSTILE_SITE_KEY=""
ENV PUBLIC_TURNSTILE_SITE_KEY=$PUBLIC_TURNSTILE_SITE_KEY
ARG PUBLIC_APP_URL="https://app.liwanos.com"
ENV PUBLIC_APP_URL=$PUBLIC_APP_URL
RUN npm run build

FROM nginx:1.27-alpine
# nginx renders templates in /etc/nginx/templates with envsubst at start-up.
# ROBOTS_TAG is set to "noindex, nofollow" on staging only; leave it empty in production
# (an empty add_header value is not sent).
# APP_ORIGIN controls connect-src and form-action in the CSP; staging must set it to the
# staging app origin matching PUBLIC_APP_URL.
ENV ROBOTS_TAG=""
ENV APP_ORIGIN="https://app.liwanos.com"
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
