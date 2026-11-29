FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt \
    && addgroup --gid 65532 modaveste \
    && adduser --uid 65532 --gid 65532 --disabled-password --gecos "" modaveste
COPY . /app
RUN chmod -R a+rX /app
USER 65532:65532

EXPOSE 8080
CMD ["gunicorn", "--bind", "0.0.0.0:8080", "--workers", "1", "--worker-class", "gthread", "--threads", "4", "--timeout", "360", "server:app"]
