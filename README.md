# User

Express + Sequelize User API on **Node.js 26.15.1 (LTS)** / npm 11.21.3, backed by **PostgreSQL over SSL/TLS**.

## SSL / TLS (required)

The database server only accepts encrypted connections; connections without SSL are rejected.
The server certificate is issued by the Nimbuz CA and renewed automatically.

The app connects with the equivalent of:

```
postgresql://postgres:<password>@ssl-on-postgresql.env-hlwwwvfzv2:5432/postgres?sslmode=verify-full&sslrootcert=nimbuz-tools-root-ca.crt
```

### Setup

1. Download the Nimbuz CA certificate once and save it as `certs/nimbuz-tools-root-ca.crt`
   (the `certs/*.crt` files are git-ignored).
2. Copy `.env.example` to `.env` and set `DB_PASSWORD`.
3. Install and start (runs the migrations, then the server):

```
nvm use          # picks up .nvmrc -> 26.15.1
npm install
npm start
```

### SSL environment variables

| Variable | Default | Description |
|---|---|---|
| `DB_SSL_MODE` | `verify-full` | `require` (encrypt only), `verify-ca` (encrypt + verify CA), `verify-full` (encrypt + verify CA and hostname) |
| `DB_SSL_ROOT_CERT` | none | Path to the CA certificate. Required for `verify-ca` and `verify-full` |
| `DB_PORT` | `5432` | Database port |

The same SSL settings are used by the app (`Connection.js`) and by `sequelize-cli` migrations
(`config/db.config.js`), both built from `config/ssl.config.js`. `sslmode=disable` is not supported.

# User API Endpoints

This document explains how to access and use the User API endpoints in the Express application.

## Base URL

```
/users
```

All routes below are prefixed with `/users`.

---

## Endpoints

### **1. Get All Users**

**GET** `/users`

**Description:**
Returns a list of all users.

**Response Example:**

```json
[
  {
    "id": 1,
    "name": "John Doe"
  }
]
```

---

### **2. Get User by ID**

**GET** `/users/:id`

**Description:**
Fetch details of a specific user by their ID.

**URL Example:**

```
/users/5
```

---

### **3. Create New User**

**POST** `/users`

**Description:**
Creates a new user.

**Body Example:**

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

### **4. Update User**

**PUT** `/users/:id`

**Description:**
Updates an existing user with the given ID.

**Body Example:**

```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

---

### **5. Delete User**

**DELETE** `/users/:id`

**Description:**
Deletes a user with the specified ID.

---


### **routes/index.js**

```js
const Express = require('express');
const router = Express.Router();

const userRoutes = require('./userroutes');

router.use('/users', userRoutes);

module.exports = router;
```

### **routes/userroutes.js**

```js
const express = require('express');
const userRoutes = express.Router({ mergeParams: true });

const UserController = require('../controller/UserController');

userRoutes.get('/', UserController.getAllUsers);
userRoutes.get('/:id', UserController.getUserById);
userRoutes.post('/', UserController.createUser);
userRoutes.put('/:id', UserController.updateUser);
userRoutes.delete('/:id', UserController.deleteUser);

module.exports = userRoutes;
```




---

## Author

API Documentation for User Module
