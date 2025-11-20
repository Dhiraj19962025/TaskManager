##  How to Run the Application

### 1. Prerequisites

You must have the following installed on your machine:
* Node.js (LTS version recommended)
* MongoDB Atlas Account (or local MongoDB instance)
* A Git client

### 2. Backend Setup & Run

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create a `.env` file** in the `backend/` directory with your MongoDB Atlas connection string and port:
    ```ini
    # backend/.env
    MONGO_URI=<Your MongoDB Atlas Connection String Here>
    PORT=5000
    ```
4.  **Run the server in development mode:**
    ```bash
    npm run dev
    ```
    The API server should start on `http://localhost:5000`.

### 3. Frontend Setup & Run

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the React client:**
    ```bash
    npm start
    ```
    The client application will typically open automatically in your browser at `http://localhost:3000`.

### 4. API Endpoints (Postman Testing)

You can test the following endpoints against `http://localhost:5000/api/tasks`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/tasks` | Creates a new task. |
| `GET` | `/api/tasks` | Retrieves all tasks. |
| `GET` | `/api/tasks/:id` | Retrieves a single task. |
| `PUT` | `/api/tasks/:id` | Updates an existing task. |
| `DELETE`| `/api/tasks/:id`| Deletes a task. |