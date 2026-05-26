## Tech Stack

Frontend: Vue 3, TypeScript, Apollo Client, Vue Router  
Backend: NestJS, TypeScript, GraphQL, TypeORM  
Database: SQLite  
Real-time: GraphQL subscriptions over WebSocket

## Backend Setup

cd backend
yarn install
yarn start:dev

Backend runs on:
http://localhost:3200/graphql

## Frontend Setup

cd frontend
yarn install
yarn dev

Frontend runs on:
http://localhost:5173

## Demo Flow

1. Register User A
2. Open a second browser/incognito window
3. Register or login as User B
4. User A creates a post
5. User B receives a real-time notification without refreshing
