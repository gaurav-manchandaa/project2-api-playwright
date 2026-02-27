# 🔌 Project 2 — REST API Testing (Playwright + JS)

API test automation using **Playwright's built-in APIRequestContext** — no extra libraries needed. Tests cover GET, POST, PUT, DELETE across 3 endpoints.

## 🌐 API Under Test
[JSONPlaceholder](https://jsonplaceholder.typicode.com) — a free public REST API for testing and prototyping.

## 🛠️ Tech Stack
- **Playwright APIRequestContext** — HTTP client built into Playwright
- **JavaScript (Node.js)** — language
- **Playwright HTML Reporter** — built-in report with pass/fail details

## 📁 Structure
```
project2-api-playwright/
├── tests/
│   ├── posts.spec.js     # 16 tests: GET, POST, PUT, DELETE /posts
│   ├── users.spec.js     # 8 tests: GET /users
│   └── todos.spec.js     # 6 tests: GET, POST /todos
├── utils/
│   └── apiHelper.js      # Reusable wrapper for request methods
├── playwright.config.js
└── package.json
```

## ✅ Test Coverage — 30 Test Cases

| Endpoint | Methods | Tests |
|----------|---------|-------|
| /posts | GET, POST, PUT, DELETE | Status codes, field validation, filters, CRUD |
| /users | GET | Count, required fields, email format, unique IDs |
| /todos | GET, POST | Count, boolean fields, filter by userId |

## 🚀 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright
npx playwright install chromium

# 3. Run all API tests
npm test

# 4. Run a specific test file
npm run test:posts
npm run test:users
npm run test:todos

# 5. View HTML report
npm run report
```

## 💡 Key Concepts Demonstrated
- API testing with Playwright (no Postman, no extra lib)
- GET / POST / PUT / DELETE request testing
- Status code validation
- Response body / JSON field validation
- Query parameter filtering
- Edge case: 404 for non-existent resources
- Reusable ApiHelper utility class
