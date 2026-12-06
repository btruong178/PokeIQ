# Build stage
FROM node:24
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

# Runtime configuration
EXPOSE 3000
CMD ["npm", "start"]
