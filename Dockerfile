# Stage 1: Build frontend
FROM node:24-alpine AS client-builder
WORKDIR /project-group-4
COPY client/package*.json ./
RUN npm install
COPY client/ .
RUN npm run build

# Stage 2: Build backend
FROM node:24-alpine AS server-builder
WORKDIR /project-group-4
COPY server/package*.json ./
RUN npm install
COPY server/ .
RUN npm run build

# Stage 3: Production image
FROM node:24-alpine AS production
WORKDIR /project-group-4

# Set to production for optimization
ENV NODE_ENV=production

# Copy built backend files and install only production dependencies
COPY --from=server-builder /project-group-4/dist ./dist
COPY --from=server-builder /project-group-4/package*.json ./
RUN npm ci --only=production

# Copy built frontend assets into the backend's public directory 
# (Assumes Express serves static files from 'public')
COPY --from=client-builder /project-group-4/dist ./public

# Copy server .env into the production image so dotenv can load DB_URL
# (the server build stage already includes the server/.env file)
COPY --from=server-builder /project-group-4/.env ./

# Expose the application port
EXPOSE 3000

# Start the server
CMD ["node", "dist/index.js"]