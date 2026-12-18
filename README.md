# Event Registration API

## Project Overview

This project is a REST API for managing event registrations. It lets clients create, read, update, and delete events, with Joi validation on requests and Firebase Firestore for storage.

The API is built with Express and TypeScript for a backend development course. Assignment 5 adds environment based configuration, Helmet and CORS security headers, OpenAPI documentation with Swagger UI, and docs hosted on GitHub Pages.

It is meant for developers who need a documented event API they can run locally, explore in Swagger UI, and call from an allowed front end origin.

## Installation

### Prerequisites

- Node.js 20.x or later
- npm
- A Firebase project with a service account key (for live Firestore use)

### Steps

1. Clone the repository:

```bash
git clone https://github.com/wonderofrrc/COMP-3018-Backend-Assignment-3.git
cd COMP-3018-Backend-Assignment-3
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment example file and fill in your values:

```bash
copy .env.example .env
```

Edit `.env` with your Firebase project id, client email, and private key. Set `ALLOWED_ORIGINS` to the front end URLs that should call the API. See `.env.example` for all required variables.

4. Start the server:

```bash
npm start
```

The API listens on `http://localhost:3000` by default (or the `PORT` value in `.env`).

## API Request Examples

### 1. Health check

```bash
curl --location "http://localhost:3000/api/v1/health"
```

Expected response:

```json
{
  "status": "OK",
  "uptime": 12.345,
  "timestamp": "2026-12-17T18:00:00.000Z",
  "version": "1.0.0"
}
```

### 2. Get all events

```bash
curl --location "http://localhost:3000/api/v1/events"
```

Expected response:

```json
{
  "message": "Events retrieved",
  "count": 1,
  "data": [
    {
      "id": "abc123",
      "name": "Tech Conference",
      "date": "2027-06-15T09:00:00.000Z",
      "capacity": 100,
      "registrationCount": 0,
      "status": "active",
      "category": "conference",
      "createdAt": "2026-12-01T10:00:00.000Z",
      "updatedAt": "2026-12-01T10:00:00.000Z"
    }
  ]
}
```

### 3. Create an event

```bash
curl --location "http://localhost:3000/api/v1/events" ^
  --header "Content-Type: application/json" ^
  --data "{\"name\":\"Tech Conference\",\"date\":\"2027-06-15T09:00:00.000Z\",\"capacity\":100,\"category\":\"conference\"}"
```

Expected response:

```json
{
  "message": "Event created",
  "data": {
    "id": "abc123",
    "name": "Tech Conference",
    "date": "2027-06-15T09:00:00.000Z",
    "capacity": 100,
    "registrationCount": 0,
    "status": "active",
    "category": "conference",
    "createdAt": "2026-12-17T18:00:00.000Z",
    "updatedAt": "2026-12-17T18:00:00.000Z"
  }
}
```

### 4. Get an event by id

```bash
curl --location "http://localhost:3000/api/v1/events/abc123"
```

Expected response:

```json
{
  "message": "Event retrieved",
  "data": {
    "id": "abc123",
    "name": "Tech Conference",
    "date": "2027-06-15T09:00:00.000Z",
    "capacity": 100,
    "registrationCount": 0,
    "status": "active",
    "category": "conference",
    "createdAt": "2026-12-01T10:00:00.000Z",
    "updatedAt": "2026-12-01T10:00:00.000Z"
  }
}
```

## Documentation

- Local Swagger UI: http://localhost:3000/api-docs
- Published docs (GitHub Pages): https://wonderofrrc.github.io/COMP-3018-Backend-Assignment-3/
