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
