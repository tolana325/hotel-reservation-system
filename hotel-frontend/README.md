# Hotel Bookings API & Frontend Project

## Overview

This project includes both a **Spring Boot Backend** and a **React Frontend**, working together to manage hotel reservations and room types.

The application allows two types of users — **Manager** and **Employee** — to log in and perform actions such as creating, editing, or viewing reservations and room types. Managers have extended permissions to edit and create room types.

The backend runs on **localhost:8080**, while the frontend runs on **localhost:5173**.


## Setup Instructions


### Backend Setup (Spring Boot)

1. Ensure **PostgreSQL** is installed and running on port `5432`.

2. Configure your database in `application.properties`:

   * `POSTGRES_USER=postgres`
   * `POSTGRES_PASSWORD=root`
   * `PORT=5432`

3. Open the backend project and run `AppRunner.java`.

   * In IntelliJ: Right-click the class → **Run**.

4. DataLoader automatically loads sample data for **Users**, **Reservations**, and **Room Types**.

5. Verify the API is running by visiting: `http://localhost:8080/login`.


### Frontend Setup (React)

1. Open the frontend project directory in VS Code.

2. Run the following commands in the terminal:

   * `npm install`  -> installs dependencies
   * `npm run dev` -> starts the application

3. The application will open at `http://localhost:5173/`.


## Connecting Frontend and Backend

The frontend uses **Axios** to communicate with the backend API. Axios is configured in a helper file (`src/api/axios.js`) with a base URL pointing to `http://localhost:8080`.

Example of a GET request:
api.get("/reservations")

Example of a POST request:
api.post("/reservations", payload)

Each request includes a JWT token stored in **Session Storage** after login.

## Login Information

To test the application, use one of the predefined accounts:

**Manager:**
`email: manager@hotelapi.com`
`password: password`

**Employee:**
`email: employee@hotelapi.com`
`password: password`

## API Endpoints

### Login

`POST /login`

**Example:**

{
  "email": "manager@hotelapi.com",
  "password": "password"
}

### Reservation API

* **GET /reservations** – Retrieve all reservations
* **GET /reservations/{id}** – Retrieve reservation by ID
* **POST /reservations** – Create a new reservation
* **PUT /reservations/{id}** – Update a reservation
* **DELETE /reservations/{id}** – Delete a reservation

**Example JSON:**

{
  "user": "manager@hotelapi.com",
  "guestEmail": "guest@email.com",
  "roomTypeId": 1,
  "checkInDate": "06-01-2022",
  "numberOfNights": 3
}

### Room Type API

* **GET /room-types** – Retrieve all room types
* **GET /room-types/{id}** – Retrieve by ID
* **POST /room-types** – Create a new room type
* **PUT /room-types/{id}** – Update a room type

**Example JSON:**

{
  "name": "King Suite",
  "description": "Spacious king bed with ocean view",
  "rate": 149.99,
  "active": true
}

## Frontend Features

* **Login Page:** Validates credentials and redirects to reservations.
* **Navbar:** Updates based on user role (Manager or Employee).
* **Reservations Page:** Displays all reservations with edit/delete options.
* **Room Types Page:** Managers can create, edit, and view all room types.
* **Validation:** Form inputs are validated using helper functions in `utils/validation.js`.
* **Error Handling:** Shows error modals and loading spinners for all API calls.
* **404 Page:** Displays a simple message when navigating to a non-existent route.

## Linting

This project uses **ESLint** with the **Airbnb Style Guide** to ensure code quality.

- Install ESLint and dependencies:

npm install eslint eslint-config-airbnb eslint-plugin-import eslint-plugin-react eslint-plugin-react-hooks --save-dev

- Initialize ESLint:

npx eslint --init

### To Run Linting:

npm run lint

All files must pass linting with zero errors (except line endings).

JSDoc comments describe each function or component

## Testing 

The testing setup uses **Vitest** and **React Testing Library** for unit and UI tests.

### To Run Tests:


npm run test
npm run test -- --coverage


### Example Test Types:

- Smoke tests – ensure components render correctly

- Snapshot tests – check UI against previous output

- DOM event tests – simulate user clicks

- Async tests – handle API or delayed updates

Snapshots are stored in **snapshots**.
To update snapshots, press u during test execution.

## Styling

The app uses Bootstrap and custom CSS in App.css.

## Error Handling & Loading

* All API errors are displayed through a `Modal` component.
* The `Spinner` component shows while fetching or submitting data.




