FROM node:22-alpine
WORKDIR /app
COPY package.json kdp-paper-specs.json index.mjs index.d.ts cli.mjs ./
ENTRYPOINT ["node", "cli.mjs"]
