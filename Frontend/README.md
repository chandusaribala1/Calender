Frontend  – README

This project contains the user interface for an event calendar system. The frontend is built using React and is designed to interact with a backend API for creating, updating, displaying, and deleting calendar events. This README provides clear instructions on installation, configuration, and running the application on a local machine.

COMPONENTS

The frontend includes the following major components:

Calendar View – Displays dates, months, and allows navigation between months.

Event Panel – Allows the user to view, add, edit, or delete events.

Event Form – Used for entering event details such as title, date, and time.

API Service Layer – Handles communication with the backend server through HTTP requests.

PREREQUISITES

Ensure the following software is installed before running the application:

Node.js (version 16 or higher recommended)

npm or yarn package manager

A backend API running locally or remotely that the frontend can communicate with

INSTALLATION

To install and set up the project on your local machine, follow these steps:

Clone the project repository:

git clone <your-frontend-repository-url>
cd <your-frontend-folder>


Install all required dependencies:

npm install


or, if using yarn:

yarn install


These commands will download and configure all packages required to run the application.

RUNNING

The application can be started through the development server included with React.

To run the project:

   npm run dev


or:

   yarn dev


Once the server has started, the application will be available at:

   http://localhost:5173     (default for Vite-based projects)
   http://localhost:3000     (default for Create-React-App projects)


Refer to your project configuration to confirm the correct port.

CONFIGURATION

The frontend communicates with the backend API using HTTP requests.
Ensure that the base URL for the API is correctly configured in the project.

Typically, this is located in an axios configuration file:

Example:

   axios.defaults.baseURL = "http://localhost:5000/api";


If your backend is running on a different port or host, update the URL accordingly.

PROJECT STRUCTURE

A general project structure is shown below:

src/
|--- components/
|     Calendar.jsx
|     EventForm.jsx
|     EventList.jsx
|--- services/
|--- pages/
|--- styles/
|--- App.jsx
|--- main.jsx


Components contain UI logic.
Services handle API communication.
App.jsx initializes and renders the main application.

BUILDING FOR PRODUCTION

To generate optimized static files suitable for deployment:

   npm run build


or:

   yarn build


The output will be placed in the dist directory.

These files can be hosted on any static file server.
