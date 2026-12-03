# Social Media App – Posts & Comments CRUD

Stack: Node.js, Express, MongoDB (Mongoose), JWT.

## Run
```bash
npm install
cp .env.example .env     # then edit JWT_SECRET / MONGO_URI
npm run dev
```

## Auth (needed to get a token)
| Method | Endpoint | Body |
|---|---|---|
| POST | /api/auth/register | `{ "name", "email", "password" }` |
| POST | /api/auth/login | `{ "email", "password" }` |

Send the token on every request below: `Authorization: Bearer <token>`

## Posts
| Method | Endpoint | Who |
|---|---|---|
| POST | /api/posts | any logged-in user |
| GET | /api/posts | returns only YOUR posts |
| GET | /api/posts/:postId | any logged-in user |
| PATCH | /api/posts/:postId | post owner only |
| DELETE | /api/posts/:postId | post owner only (also deletes its comments) |

Body: `{ "title": "optional", "content": "required on create" }`

## Comments
| Method | Endpoint | Who |
|---|---|---|
| POST | /api/posts/:postId/comments | any logged-in user |
| GET | /api/posts/:postId/comments | any logged-in user |
| GET | /api/comments/:commentId | any logged-in user |
| PATCH | /api/comments/:commentId | comment owner only |
| DELETE | /api/comments/:commentId | comment owner OR post owner |

Body: `{ "content": "..." }`

## Status codes
201 created · 400 validation/bad id · 401 not authenticated · 403 not the owner · 404 not found · 409 duplicate email
