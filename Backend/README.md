Calendar Backend - README
This backend application provides API services for storing and managing calendar events. It is built using Node.js, Express, TypeScript, and MongoDB. The following instructions explain the components of the project along with the steps required to install dependencies and run the application on a local machine.
COMPONENTS

server.ts – Main entry point that initializes the Express server.

routes/ – Defines all API routes.

controllers/ – Handles API logic for event operations.

models/ – Contains the MongoDB event schema and model.

.env – Stores environment variables such as database URL and port.

REQUIREMENTS

To run this application on your local system, ensure that the following software is installed:

Node.js (version 16 or higher)

npm (comes with Node.js)

MongoDB Server (running locally or via Atlas)

TypeScript compiler

INSTALLING DEPENDENCIES

After downloading or cloning the project directory, open a terminal inside the backend folder and run:

npm install


This command installs all required project dependencies listed in package.json.

ENVIRONMENT SETUP

The backend requires a .env file to run correctly. Create a new file named .env in the root directory of the backend and add the following:

MONGO_URI=mongodb://localhost:27017/calendarDB
PORT=5000


You may replace MONGO_URI with a MongoDB Atlas connection string if preferred.

STARTING MONGODB

If using a local MongoDB installation, ensure that the MongoDB server is running.

Windows

Open the Services window

Locate "MongoDB Server"

Ensure its status is "Running"

Alternatively, if using the command-line:

mongod


This starts the MongoDB server on its default port.

RUNNING THE APPLICATION

To start the backend in development mode, use:

npm run dev


This command compiles and runs the TypeScript server using nodemon. Once the application starts, the console should display messages confirming that the server and MongoDB connection are active.

The backend will be available at:

http://localhost:5000

API Endpoints

The following endpoints are available for interacting with calendar events:

GET /api/events
Fetches all stored events.

POST /api/events
Creates a new event.

DELETE /api/events/:id
Deletes an event by ID.

PROJECT STRUCTURE
backend/
|-- src/
|   |--- controllers/
|   |--- models/
|   |--- routes/
|   |--- server.ts
|-- package.json
|-- tsconfig.json
|-- .env
|-- README.md