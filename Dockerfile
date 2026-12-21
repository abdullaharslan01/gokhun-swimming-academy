# Gökhun Swimming — Next.js uygulaması (sayfalar sunucuda üretilir, içerik /data'da)
FROM node:24-alpine AS bagimlilik
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS derle
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=bagimlilik /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 DATA_DIR=/data
# su-exec: başlangıçta /data'nın sahibini düzeltip uygulamayı yetkisiz kullanıcıyla çalıştırmak için
RUN apk add --no-cache su-exec && addgroup -S app && adduser -S -G app app && mkdir -p /data/uploads
COPY --from=derle /app/.next/standalone ./
COPY --from=derle /app/.next/static ./.next/static
COPY --from=derle /app/public ./public
COPY --from=derle /app/scripts/sifre.mjs ./scripts/sifre.mjs
COPY docker/baslat.sh /usr/local/bin/baslat
EXPOSE 3000
ENTRYPOINT ["baslat"]
CMD ["node", "server.js"]
