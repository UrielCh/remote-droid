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
ARG VERSION
ENV VERSION=${VERSION}

RUN apk add --no-cache libstdc++ libgcc libusb eudev-libs

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml* bun.lock* ./
RUN bun install --production --frozen-lockfile

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/public ./public
COPY .android /root/.android

CMD ["bun", "dist/main.js"]
