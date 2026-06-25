FROM node:22-bookworm-slim

WORKDIR /app

ENV NODE_OPTIONS=--dns-result-order=ipv4first
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && update-ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm config set registry https://registry.npmjs.org/ \
    && npm config set strict-ssl false \
    && npm install --no-audit --no-fund

COPY . .

EXPOSE 3001

CMD ["npm", "run", "start:dev"]
