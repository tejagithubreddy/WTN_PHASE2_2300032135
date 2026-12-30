# Hotel Management System
React (Vite) + Java Spring Boot (Maven) + MySQL 8

## Run
Needs Java 17+, Maven, Node 20+ and a running MySQL server.

1. Set your MySQL password in the terminal:
   - macOS/Linux: `export DB_PASSWORD=yourpass`
   - Windows cmd: `set DB_PASSWORD=yourpass`
   - PowerShell: `$env:DB_PASSWORD="yourpass"`

   The user is `root` unless you set DB_USER.
2. `cd backend && mvn spring-boot:run` (port 8080)
3. In a second terminal: `cd frontend && npm install && npm run dev`
4. Open http://localhost:5173

The `hotel` database, its tables and six sample rooms are created on first run.

## API
- GET /api/rooms
- GET /api/bookings
- POST /api/bookings
- PATCH /api/bookings/{id}?status=CHECKED_IN | CHECKED_OUT | CANCELLED

## Login
| Username | Default password | Can do |
|---|---|---|
| admin | admin123 | Everything, including managing rooms |
| reception | staff123 | Bookings, check-in/out, invoices |

Change passwords with the ADMIN_PASSWORD and STAFF_PASSWORD environment variables before starting the backend.
Logins are for demo use: use HTTPS and database-stored users before real deployment. Refreshing the page signs you out.
