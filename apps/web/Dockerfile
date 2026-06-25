FROM node:22-bookworm-slim

WORKDIR /app

ENV NODE_OPTIONS=--dns-result-order=ipv4first

COPY package*.json ./

RUN npm config set registry https://registry.npmjs.org/ \
    && npm config set strict-ssl false \
    && npm install --no-audit --no-fund

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
