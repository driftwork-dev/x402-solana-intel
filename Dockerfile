FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY LICENSE README.md ./
ENTRYPOINT ["node", "/app/bin/mcp.js"]
