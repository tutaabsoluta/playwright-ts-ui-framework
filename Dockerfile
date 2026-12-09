# Same image CI uses: browsers and system dependencies are preinstalled.
# Keep the tag in sync with @playwright/test in package-lock.json (and with .github/workflows/playwright.yml).
FROM mcr.microsoft.com/playwright:v1.59.1-noble

WORKDIR /app

# Install dependencies first so this layer is cached until package-lock.json changes
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Run everything on Chromium by default; pass any Playwright arguments to override, e.g.
#   docker run --rm playwright-ui-framework --project=firefox --grep @smoke
ENTRYPOINT ["npx", "playwright", "test"]
CMD ["--project=chromium", "--workers=2"]
