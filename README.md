# AI Task Processing Platform

A MERN full-stack application for processing AI tasks asynchronously using Python workers, Docker, Kubernetes, and Argo CD.

## Features

- User registration and login with JWT authentication
- Create and manage AI tasks (uppercase, lowercase, reverse, word count)
- Synchronous task processing with status tracking
- View task logs and results
- Simple deployment to any Node.js hosting

## Architecture

- **Frontend**: React with Material UI and React Router
- **Backend**: Node.js + Express with MongoDB
- **Database**: MongoDB
- **Processing**: Synchronous in Node.js backend

## Local Development

### Prerequisites

- MongoDB (local or cloud like MongoDB Atlas)
- Node.js 18+

### Setup

1. Clone the repository
2. Start MongoDB locally or use cloud instance
3. Install backend dependencies: `cd backend && npm install`
4. Install frontend dependencies: `cd frontend && npm install`
5. Create `.env` files based on `.env.example`
6. Start backend: `cd backend && npm run dev`
7. Start frontend: `cd frontend && npm start`

## Deployment

### Backend

Deploy to services like Heroku, Vercel, or any Node.js hosting with MongoDB.

### Frontend

Deploy to Vercel, Netlify, or any static hosting.

## Security

- Password hashing with bcrypt
- JWT authentication
- Helmet middleware
- Rate limiting
- No hardcoded secrets

## Architecture Document

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed design decisions.
