# Base stage - shared dependencies
FROM node:24 AS base
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Development stage
FROM base AS development
EXPOSE 80
CMD ["npm", "run", "dev"]

# Production stage
FROM base AS production
EXPOSE 80
CMD ["npm", "start"]