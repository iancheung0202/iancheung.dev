FROM python:3.12-slim

COPY --from=ghcr.io/getzola/zola:v0.21.0 /bin/zola /usr/local/bin/zola

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# shown in the footer line; scripts/deploy.sh passes them in
ARG BUILD_COMMIT=""
ARG BUILD_DATE=""
ENV BUILD_COMMIT=$BUILD_COMMIT BUILD_DATE=$BUILD_DATE
RUN zola build

VOLUME ["/app/data"]
EXPOSE 8085
CMD ["python3", "main.py"]
