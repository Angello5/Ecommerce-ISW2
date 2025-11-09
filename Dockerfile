FROM node:18-slim AS builder

# Create app directory
WORKDIR /app

# Install app dependencies
COPY server/package*.json ./
RUN npm install --production

# Bundle app source
COPY server ./server
COPY public ./public

# Set environment variables
ENV NODE_ENV=production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs && \
    chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 3000

CMD ["node", "server/server.js"]
