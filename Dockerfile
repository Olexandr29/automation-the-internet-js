FROM node:24-slim

WORKDIR /app

COPY package*.json ./

# Install project dependencies from the lockfile
RUN npm ci

COPY . .
