FROM node:20 AS frontend-builder

# Set the working directory to /app
WORKDIR /app

# Install OpenSSL
# RUN apt-get update -y && apt-get install -y openssl

# Copy the pnpm-lock.yaml and .npmrc (if they exist) for dependency installation
COPY pnpm-lock.yaml ./
#COPY .npmrc ./

# Install pnpm globally
RUN npm install -g pnpm

# Install dependencies using pnpm
COPY package.json ./
RUN pnpm install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Build the application
RUN pnpm build

FROM node:20-slim

# Set the working directory to /app
WORKDIR /app

# RUN apt-get update -y && apt-get install -y openssl

# Install pnpm globally
RUN npm install -g pnpm

# Copy built assets and dependencies from frontend-builder stage
COPY --from=frontend-builder /app ./

# Expose the port the app runs on
#EXPOSE 3000

# Command to run the Next.js application
CMD ["pnpm", "start"]
