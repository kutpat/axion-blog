# The blog image: static files and a file server, nothing else.
#
# Built by the release workflow from the release tag, never on the VPS. The
# server runs no application code: Caddy serves dist/ with the headers in the
# Caddyfile beside this file.

# ---- build ----------------------------------------------------------------
FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
# No git hooks inside the image.
ENV SKIP_SIMPLE_GIT_HOOKS=1
RUN pnpm install --frozen-lockfile
COPY . .
# The release this image is. Written to /version.txt, which the deploy reads
# back through the edge to prove what is live.
ARG BUILD_TAG=dev
ENV BUILD_TAG=$BUILD_TAG
RUN pnpm build

# ---- serve ----------------------------------------------------------------
# Pinned by digest, as every image on the host is (website decision 5.136).
# 2.11.9 was the current patch at the 2026-12-03 security check.
FROM caddy:2.11.9-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
# Non-root, and nothing to write: the compose file mounts the filesystem
# read-only with a small tmpfs for Caddy's own state.
ENV XDG_CONFIG_HOME=/tmp/config XDG_DATA_HOME=/tmp/data
USER 10001:10001
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
