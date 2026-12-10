FROM oven/bun:1-alpine AS build

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml* bun.lock* tsconfig.json tsconfig.build.json nest-cli.json ./
RUN bun install --frozen-lockfile

COPY src ./src
COPY public ./public
RUN bun --bun run build:preact && bun --bun run build

FROM oven/bun:1-alpine AS production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
ARG VERSION=1.0.1
ENV VERSION=${VERSION}
ARG CREATED=""
ARG REVISION=""

LABEL org.opencontainers.image.title="remote-droid" \
      org.opencontainers.image.description="REST & WebSocket API (with OpenAPI/Swagger and Web UI) to remotely control multiple Android devices over ADB" \
      org.opencontainers.image.url="https://hub.docker.com/r/urielch/remote-droid" \
      org.opencontainers.image.source="https://github.com/UrielCh/remote-droid" \
      org.opencontainers.image.documentation="https://github.com/UrielCh/remote-droid#readme" \
      org.opencontainers.image.version="${VERSION}" \
      org.opencontainers.image.created="${CREATED}" \
      org.opencontainers.image.revision="${REVISION}" \
      org.opencontainers.image.licenses="MIT"

RUN apk add --no-cache libstdc++ libgcc libusb eudev-libs

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml* bun.lock* ./
RUN bun install --production --frozen-lockfile

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/public ./public
COPY .android /root/.android

EXPOSE 3009

CMD ["bun", "dist/main.js"]
