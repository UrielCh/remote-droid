FROM node:24-alpine AS build

WORKDIR /usr/src/app
RUN corepack enable

COPY package.json pnpm-lock.yaml tsconfig.json tsconfig.build.json nest-cli.json ./
RUN pnpm install --frozen-lockfile

COPY src ./src
COPY public ./public
RUN pnpm run build

FROM node:24-alpine AS production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
ARG VERSION
ENV VERSION=${VERSION}

WORKDIR /usr/src/app
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/public ./public
COPY .android /root/.android

CMD ["node", "dist/main.js"]
