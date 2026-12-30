# Quartz (https://quartz.jzhao.xyz) with the iancheung.dev header and colours.
FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /quartz
RUN git clone --depth 1 --branch v4.5.2 https://github.com/jackyzha0/quartz.git . && npm ci
COPY quartz.config.ts quartz.layout.ts ./
COPY custom.scss quartz/styles/custom.scss
COPY SiteHeader.tsx SiteFooter.tsx SectionHeading.tsx quartz/components/
COPY siteheader.inline.ts siteheader-init.inline.ts sitefooter.inline.ts quartz/components/scripts/
# Nextcloud keeps a note's pasted images in a hidden ".attachments.<id>" folder beside it
RUN sed -i 's/gitignore: true,/gitignore: true, dot: true,/' quartz/util/glob.ts && grep -q "dot: true" quartz/util/glob.ts
COPY patches.mjs ./
RUN node patches.mjs
RUN printf '\nexport { default as SiteHeader } from "./SiteHeader"\nexport { default as SectionHeading } from "./SectionHeading"\nexport { default as SiteFooter } from "./SiteFooter"\n' >> quartz/components/index.ts
ENTRYPOINT ["npx", "quartz", "build"]
