# Employee Management System

GraphQL API backend for users and employees (Node.js, Express, Apollo Server, MongoDB). Test with Postman.

**Repository:** COMP3133_101523555_Assignment1  
**Name:** Kenneth Shifa | **Student ID:** 101523555

## Setup

1. `npm install`
2. Create `.env` with `MONGODB_URI` and `DB_NAME` (e.g. `comp3133_101523555_Assigment1`). Optional: `PORT`, `JWT_SECRET`, Cloudinary vars.
3. `npm start` → server at **http://localhost:4000**

## API

**POST** `http://localhost:4000/graphql` (Body: raw JSON, `{ "query": "..." }`)

**Queries:** login, getAllEmployees, getEmployeeByEid, getEmployeesByDesignationOrDepartment  
**Mutations:** signup, addEmployee, updateEmployee, deleteEmployee

## Postman

Import `postman/COMP3133_Assignment1_Postman_Collection.json`. Run Signup → Login → Add employee, then set collection variable **employeeId** from the add response for Get/Update/Delete by eid.
## Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local instance or Atlas connection string)
- **Postman** (or another HTTP client) for testing

Create this user with the **Signup** mutation, then use the same credentials in the **Login** query.

Create with Signup, then use in Login.


## Running the App

```bash
npm start
```

Server runs at **http://localhost:4000**. For development with auto-reload:

```bash
npm run dev
```

---

## API Overview

### GraphQL endpoint

**POST** `http://localhost:4000/graphql`

Content-Type: `application/json`  
Body: `{ "query": "<your GraphQL query or mutation>" }`

### Operations

| Type     | Operation                              | Description |
|----------|----------------------------------------|-------------|
| Mutation | `signup(input)`                        | Create a user account |
| Query    | `login(input)`                         | Log in with username or email + password |
| Query    | `getAllEmployees`                      | List all employees |
| Mutation | `addEmployee(input)`                   | Add a new employee |
| Query    | `getEmployeeByEid(eid)`                | Get one employee by ID |
| Mutation | `updateEmployee(eid, input)`           | Update an employee |
| Mutation | `deleteEmployee(eid)`                  | Delete an employee |
| Query    | `getEmployeesByDesignationOrDepartment(designation, department)` | Filter employees |

Login and signup return a **user** object (no password), a **token** (JWT), and a **message**.

---

## Testing with Postman

1. **Import the collection**  
   In Postman: **File → Import** → select `postman/COMP3133_Assignment1_Postman_Collection.json`.

2. **Start the server**  
   Run `npm start` so the API is available at `http://localhost:4000`.

3. **Run requests in order**  
   - Use **1. Signup** to create a user, then **2. Login** to get a token.
   - Use **4. Add employee** to create an employee; copy the returned `_id`.
   - In the collection, set the variable **employeeId** to that `_id` for **5. Get employee by eid**, **6. Update employee**, and **7. Delete employee**.

4. **Request body**  
   All GraphQL requests use **Body → raw → JSON** with a `query` (or `mutation`) string.

---


## Database

`comp3133_101523555_Assigment1` — collections: **users**, **employees**

## Sample user

| Username | Email             | Password   |
|----------|-------------------|------------|
| johndoe  | john@example.com  | secret123  |

