FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8080
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN mkdir -p /data
ENV DJANGO_DEBUG=false
ENV DJANGO_SECRET_KEY=container-demo-change-me
ENV DJANGO_ALLOWED_HOSTS=*
ENV SQLITE_PATH=/data/db.sqlite3
EXPOSE 8080
CMD ["sh", "-c", "python manage.py migrate && python demo_app.py"]
