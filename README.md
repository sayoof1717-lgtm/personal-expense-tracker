# Personal Expense Tracker API

A beginner-friendly REST API built for the Backend Database & Authentication practical assignment.

## Requirements

- Node.js (LTS recommended)
- MongoDB Community Server running locally
- npm

## Setup

1. Open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Set a private `JWT_SECRET` value in `.env`.
5. Make sure MongoDB is running locally.

## Run

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The default server URL is `http://localhost:3000`.

## Authentication

For protected routes, send this header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## API Endpoints

### User routes

| Method | Endpoint | Authentication |
|---|---|---|
| POST | `/users` | Public |
| POST | `/login` | Public |
| GET | `/profile` | Required |
| PATCH | `/profile` | Required |
| DELETE | `/profile` | Required |
| DELETE | `/logout` | Required |
| DELETE | `/logoutAll` | Required |

Example signup body:

```json
{
  "username": "User A",
  "email": "usera@example.com",
  "password": "Password1!",
  "age": 20,
  "monthlyBudget": 5000
}
```

Example login body:

```json
{
  "email": "usera@example.com",
  "password": "Password1!"
}
```

Example profile update:

```json
{
  "monthlyBudget": 6500
}
```

### Expense routes

| Method | Endpoint | Authentication |
|---|---|---|
| POST | `/expenses` | Required |
| GET | `/expenses` | Required |
| GET | `/expenses/:id` | Required |
| PATCH | `/expenses/:id` | Required |
| DELETE | `/expenses/:id` | Required |

Example expense body:

```json
{
  "title": "Lunch",
  "amount": 120,
  "category": "food",
  "notes": "Lunch at university",
  "isPaid": true
}
```

Allowed expense update fields: `title`, `amount`, `category`, `notes`, `isPaid`.

## Postman / Thunder Client Testing Checklist

1. **Create User A**
   - `POST http://localhost:3000/users`
   - Use the signup JSON above.
   - Expected: `201`, with `user` and `token`.
   - Confirm `user` contains neither `password` nor `tokens`.

2. **Create User B**
   - Repeat signup with a different email.
   - Save User B's token separately.

3. **Log in as User A**
   - `POST http://localhost:3000/login`
   - Expected: `200`, with `user` and `token`.

4. **Create two expenses as User A**
   - `POST http://localhost:3000/expenses`
   - Add `Authorization: Bearer USER_A_TOKEN`.
   - Send the example expense body, then create another expense.
   - Expected: `201` for each.

5. **List User A's expenses**
   - `GET http://localhost:3000/expenses`
   - Use User A's token.
   - Expected: only User A's expenses.

6. **Test ownership using User B**
   - Use User B's token to request User A's expense:
     `GET /expenses/USER_A_EXPENSE_ID`
   - Try `PATCH /expenses/USER_A_EXPENSE_ID` with a valid update body.
   - Try `DELETE /expenses/USER_A_EXPENSE_ID`.
   - Expected for all three: `404 Expense not found`.

7. **Update User A's password**
   - `PATCH /profile` using User A's current token.
   - Body:
     ```json
     { "password": "NewPassword2!" }
     ```
   - Expected: `200`; password is not returned.

8. **Verify password hashing**
   - Log in with User A's new password.
   - Expected: `200`.
   - The old password should no longer work.

9. **Test single-session logout**
   - Log in twice as User A to obtain two tokens.
   - `DELETE /logout` with the first token.
   - Expected: `200`.
   - The first token should receive `401` on a protected endpoint; the second token should still work.

10. **Test logout from all sessions**
    - `DELETE /logoutAll` using a currently valid User A token.
    - Expected: `200`.
    - All previously issued User A tokens should now receive `401`.

## Notes

- Expense ownership is assigned from `req.user._id`, not trusted from the request body.
- All expense lookups, updates, and deletions include both the expense ID and authenticated owner.
- Passwords are hashed by the User model's `pre('save')` hook.
- JWT tokens are stored on the user to support individual logout and logout-all.
- Do not upload your real `.env` file or secrets to GitHub.
