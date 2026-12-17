# Postman — Eman Bookstore API

Import `eman-bookstore.postman_collection.json` into Postman (Import → File).
Collection variables: `baseUrl = http://localhost:5000`, `categoryId`, `bookId` (filled automatically by the POST request).

## Before you start (admin login — needed for POST / PUT / PATCH / DELETE)

Books write operations are **admin-only** (Better Auth session cookie, `role = "admin"`).
GET is public. Do this once in Postman (these two auth requests are not part of the 5-endpoint collection):

1. Sign up — `POST http://localhost:5000/api/auth/sign-up/email`
   Header: `Content-Type: application/json`
   Body:
   ```json
   { "name": "Mahmoud", "email": "admin@eman.local", "password": "Admin123456" }
   ```
2. Promote yourself to admin + seed data (in the project root):
   ```bash
   SEED_ADMIN_EMAIL=admin@eman.local pnpm --filter server db:seed
   ```
   The seed prints category IDs — copy one into the collection variable `categoryId`.
3. Sign in — `POST http://localhost:5000/api/auth/sign-in/email`
   Body:
   ```json
   { "email": "admin@eman.local", "password": "Admin123456" }
   ```
   Postman stores the session cookie automatically; keep using the same Postman workspace so the cookie is sent with the 5 requests.

## The 5 endpoints (run in this order)

### 1. POST — Create a book
- URL: `http://localhost:5000/api/books`
- Header: `Content-Type: application/json`
- Body:
```json
{
  "title": "كتاب تجريبي للاختبار",
  "description": "كتاب تم إنشاؤه من Postman لاختبار الـ API",
  "price": 150,
  "quantity": 5,
  "categoryId": "{{categoryId}}",
  "author": "محمود عبد الناصر"
}
```
- Expected: `201 Created`, `{ "success": true, "message": "تم إضافة الكتاب بنجاح", "data": { "id": "...", "title": "...", ... } }`
- Copy `data.id` into the `bookId` variable (the collection does this automatically).

### 2. GET — Read the book
- URL: `http://localhost:5000/api/books/{{bookId}}` (paste the id from step 1)
- No body, no auth.
- Expected: `200 OK` with the book in `data` (including `category` name and `stock`).

### 3. PUT — Full update (replace)
- URL: `http://localhost:5000/api/books/{{bookId}}`
- Header: `Content-Type: application/json`
- Body (all main fields are required):
```json
{
  "title": "كتاب تجريبي للاختبار - نسخة محدثة",
  "description": "تم تحديث بيانات الكتاب بالكامل باستخدام PUT",
  "price": 175,
  "quantity": 8,
  "categoryId": "{{categoryId}}",
  "author": "محمود عبد الناصر"
}
```
- Expected: `200 OK`, message `تم استبدال بيانات الكتاب بنجاح`, updated book in `data`.

### 4. PATCH — Partial update
- URL: `http://localhost:5000/api/books/{{bookId}}`
- Header: `Content-Type: application/json`
- Body (only the fields you want to change):
```json
{
  "price": 160,
  "quantity": 7
}
```
- Expected: `200 OK`, message `تم تحديث الكتاب بنجاح`, book with `price: 160` and `stock: 7`.

### 5. DELETE — Delete the book
- URL: `http://localhost:5000/api/books/{{bookId}}`
- No body.
- Expected: `200 OK`, `{ "success": true, "message": "تم حذف الكتاب بنجاح" }`
