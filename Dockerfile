# Official Playwright image: Node.js plus all three browsers and their system libraries.
# Keep the tag in step with the @playwright/test version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

ENV CI=true

# Run everything by default; pass other arguments to run a subset, e.g.
#   docker run --rm ecommerce-tests --project=chromium --grep @smoke
ENTRYPOINT ["npx", "playwright", "test"]
