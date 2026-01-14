# Nathan AI Docker Configuration for Fly.io

FROM python:3.11-slim

# Set working directory
WORKDIR /app

# Copy project files
COPY . .

# Install Python dependencies (if any)
RUN pip install --no-cache-dir --upgrade pip

# Expose port
EXPOSE 8080

# Set environment variable for port
ENV PORT=8080

# Run the server on port 8080
CMD ["python", "serve.py", "8080"]
