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

Each request includes authentication headers stored in **Session Storage** after login.


## Login Information

To test the application, use one of the predefined accounts:

**Manager:**
`email: manager@hotelapi.com`
`password: password`

**Employee:**
`email: employee@hotelapi.com`
`password: password`

After login, a **JWT token** is stored in Session Storage to authenticate future requests.

## API Endpoints

### Login

`POST /login`

**Example JSON:**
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

* **Login Page:** Validates email and password, redirects to reservations.
* **Navbar:** Updates based on user role (Manager or Employee).
* **Reservations Page:** Displays all reservations with edit/delete options.
* **Room Types Page:** Managers can create, edit, and view all room types.
* **Validation:** Form inputs are validated using helper functions in `utils/validation.js`.
* **Error Handling:** Shows error modals and loading spinners for all API calls.
* **404 Page:** Displays a simple message when navigating to a non-existent route.


## Linting

This project uses **ESLint** with the **Airbnb Style Guide** to ensure code quality.

### To Run Linting:

npm run lint

All files must pass linting with zero errors (except line endings).

## Testing

The testing setup uses **Jest** and **React Testing Library**. Unit and snapshot tests ensure components render correctly and API functions behave as expected.

### To Run Tests:

npm run test

## Styling

Basic styling is added through CSS, Bootstrap library.


## Error Handling & Loading

* All API errors are displayed through a `Modal` component.
* The `Spinner` component shows while fetching or submitting data.
* The app gracefully handles `403` (Unauthorized) and `404` (Not Found) errors.


