KRINIX BATTERY MANAGEMENT SYSTEM - COMPLETE DOCUMENTATION

========================================
TABLE OF CONTENTS
========================================

1. Product Overview
2. Technology Stack
3. Project Structure
4. Getting Started
5. Backend Setup
6. Frontend Setup
7. API Documentation
8. Architecture Patterns
9. Security Implementation
10. Development Workflow


========================================
1. PRODUCT OVERVIEW
========================================

Krinix is a battery management system designed for lithium-ion battery manufacturers and distributors. The platform enables factory managers to manage inventory, track orders, and coordinate with shopkeepers across multiple locations.


========================================
2. TECHNOLOGY STACK
========================================

BACKEND OPTIONS (Two implementations available):

Option 1: Spring Boot Backend (Production-Ready)
- Framework: Spring Boot 3.2.0
- Language: Java 17
- Build Tool: Maven 3.6+
- Database: H2 in-memory (development), JPA/Hibernate ORM
- Security: Spring Security with JWT authentication
- Libraries: Lombok, JJWT 0.11.5, Spring Validation

Option 2: Node.js Backend (Development/Testing)
- Runtime: Node.js
- Framework: Express.js
- Authentication: JWT with bcryptjs
- Storage: In-memory arrays (development only)

FRONTEND:
- Framework: React 19.2.0
- Build Tool: Vite 7.2.4
- HTTP Client: Axios (via api.js service layer)
- Styling: CSS modules with responsive design
- State Management: React hooks (useState, useEffect)

SECURITY:
- JWT-based authentication with Bearer tokens
- Password hashing with BCrypt
- CORS enabled for localhost:5173
- Stateless session management
- Token expiration: 24 hours


========================================
3. PROJECT STRUCTURE
========================================

REPOSITORY LAYOUT:

Root Directory:
- krinix-backend/              (Spring Boot backend)
- react-landing-site/          (React frontend + Node.js backend)
- .kiro/                       (Kiro configuration)
- START_BACKEND.bat            (Windows launcher for Spring Boot)
- START_FRONTEND.bat           (Windows launcher for React)
- QUICK_START.md               (Quick start guide)

SPRING BOOT BACKEND STRUCTURE:

krinix-backend/
  src/main/java/com/krinix/
    config/                    (Application configuration)
      DataInitializer.java     (Seed data for development)
    controller/                (REST API endpoints)
      AuthController.java
      BatteryController.java
      DashboardController.java
      OrderController.java
      ShopkeeperController.java
    dto/                       (Data Transfer Objects)
      AuthResponse.java
      LoginRequest.java
      RegisterRequest.java
      UserDTO.java
    model/                     (JPA entities)
      Battery.java
      Order.java
      Shopkeeper.java
      User.java
    repository/                (JPA repositories)
      BatteryRepository.java
      OrderRepository.java
      ShopkeeperRepository.java
      UserRepository.java
    security/                  (Security configuration)
      JwtAuthenticationFilter.java
      JwtUtil.java
      SecurityConfig.java
    service/                   (Business logic)
      AuthService.java
    KrinixApplication.java     (Main application class)
  src/main/resources/
    application.properties     (Configuration file)
  pom.xml                      (Maven dependencies)

REACT FRONTEND STRUCTURE:

react-landing-site/
  src/
    components/                (React components)
      modals/                  (Modal dialogs)
        AddBatteryModal.jsx
        AddOrderModal.jsx
        AddShopkeeperModal.jsx
        Modal.css
      About.jsx                (Landing page sections)
      Hero.jsx
      Testimonials.jsx
      Navbar.jsx               (Navigation)
      Login.jsx                (Authentication)
      Register.jsx
      FactoryDashboard.jsx     (Main dashboard)
    services/
      api.js                   (Axios API client with interceptors)
    assets/                    (Static assets)
    App.jsx                    (Root component with routing)
    main.jsx                   (React entry point)
    index.css                  (Global styles)
  server/                      (Node.js backend alternative)
    server.js                  (Express server)
    package.json
  public/                      (Static files)
  package.json                 (Frontend dependencies)
  vite.config.js               (Vite configuration)


========================================
4. GETTING STARTED
========================================

EASY WAY (Windows):

Step 1: Start Backend
- Double-click: START_BACKEND.bat
- Wait for: "Server running on http://localhost:5000"

Step 2: Start Frontend
- Double-click: START_FRONTEND.bat
- Wait for: "Local: http://localhost:5173/"

MANUAL WAY (Any OS):

Terminal 1 - Backend:
cd react-landing-site/server
node server.js

Terminal 2 - Frontend:
cd react-landing-site
npm run dev

WHAT TO DO NEXT:

1. Open Browser: http://localhost:5173

2. Register New Account:
   - Click "Register" button
   - Fill in details
   - Select Role: "Factory Manager"
   - Create account

3. Login:
   - Use your email and password
   - You will see the professional dashboard

FEATURES YOU WILL SEE:
- Professional responsive dashboard
- Real-time statistics cards
- Orders management table
- Top products section
- Mobile-friendly sidebar
- Secure JWT authentication
- Role-based access control

TEST RESPONSIVE DESIGN:
- Resize browser window
- Try on mobile (F12 then Device toolbar)
- Click hamburger menu on mobile

COLOR SCHEME:
- Orange: ff6b35, f7931e
- Blue: 1e88e5
- Clean white backgrounds


========================================
5. BACKEND SETUP
========================================

SPRING BOOT BACKEND:

Prerequisites:
- Java 17 or higher
- Maven 3.6+

Run the Application:
cd krinix-backend
mvn spring-boot:run

Server will start on: http://localhost:5000

H2 Database Console:
- URL: http://localhost:5000/h2-console
- JDBC URL: jdbc:h2:mem:krinixdb
- Username: sa
- Password: (leave empty)

Build for Production:
mvn clean package
java -jar target/krinix-backend-1.0.0.jar

Configuration File:
krinix-backend/src/main/resources/application.properties
- Server port: 5000
- JWT secret and expiration
- Database settings
- CORS origins

NODE.JS BACKEND:

Prerequisites:
- Node.js installed

Run the Application:
cd react-landing-site/server
node server.js

Server will start on: http://localhost:5000

Configuration:
- Port and JWT secret defined in server.js
- In-memory data structures for development


========================================
6. FRONTEND SETUP
========================================

Prerequisites:
- Node.js installed

Installation:
cd react-landing-site
npm install

Run Development Server:
npm run dev
Server will start on: http://localhost:5173

Other Commands:
npm run build    (Production build)
npm run lint     (Run ESLint)
npm run preview  (Preview production build)

Configuration:
Create .env file (see .env.example):
VITE_API_URL=http://localhost:5000/api


========================================
7. API DOCUMENTATION
========================================

BASE URL: http://localhost:5000/api

AUTHENTICATION:
All protected endpoints require Bearer token in Authorization header

PUBLIC ENDPOINTS:

POST /api/auth/register
Register new user
Body: {
  fullName: string,
  email: string,
  phone: string,
  role: string,
  password: string,
  companyName: string (optional),
  address: string (optional)
}

POST /api/auth/login
Login user
Body: {
  email: string,
  password: string
}
Response: {
  token: string,
  user: object
}

PROTECTED ENDPOINTS:

GET /api/auth/profile
Get user profile (requires token)

BATTERIES:
GET /api/batteries - Get all batteries
POST /api/batteries - Add new battery
PUT /api/batteries/{id} - Update battery
DELETE /api/batteries/{id} - Delete battery

ORDERS:
GET /api/orders - Get all orders
POST /api/orders - Create new order
PUT /api/orders/{id} - Update order status
DELETE /api/orders/{id} - Delete order

SHOPKEEPERS:
GET /api/shopkeepers - Get all shopkeepers
POST /api/shopkeepers - Add new shopkeeper
PUT /api/shopkeepers/{id} - Update shopkeeper
DELETE /api/shopkeepers/{id} - Delete shopkeeper

DASHBOARD:
GET /api/dashboard/stats - Get dashboard statistics
Response: {
  totalBatteries: number,
  activeOrders: number,
  totalShopkeepers: number,
  totalRevenue: number
}


========================================
8. ARCHITECTURE PATTERNS
========================================

BACKEND (Spring Boot):

Layered Architecture:
Controller -> Service -> Repository -> Model

- DTOs: Separate request/response objects from entities
- Repository Pattern: JPA repositories for data access
- Dependency Injection: Constructor injection with Lombok @RequiredArgsConstructor
- Security Filter Chain: JWT authentication filter before Spring Security

FRONTEND:

Component-Based Architecture:
- Reusable React components
- Service Layer: Centralized API calls in services/api.js
- Axios Interceptors: Automatic token injection for authenticated requests
- Local Storage: Token and user data persistence
- Client-Side Routing: Page navigation via state management in App.jsx

DATA FLOW:

1. User interacts with React component
2. Component calls API service method (api.js)
3. Axios interceptor adds JWT token to request
4. Backend controller receives request
5. Controller delegates to service layer
6. Service performs business logic and calls repository
7. Repository interacts with database
8. Response flows back through layers
9. Frontend updates component state and re-renders


========================================
9. SECURITY IMPLEMENTATION
========================================

JWT AUTHENTICATION:
- Token generated on successful login
- Token stored in localStorage
- Token sent with every API request via Authorization header
- Token expires after 24 hours

PASSWORD SECURITY:
- Passwords hashed using BCrypt
- Never stored in plain text
- Salt rounds: 10 (default)

CORS CONFIGURATION:
- Allowed origin: http://localhost:5173
- Allowed methods: GET, POST, PUT, DELETE, OPTIONS
- Credentials allowed: true

SPRING SECURITY:
- Stateless session management
- JWT filter before UsernamePasswordAuthenticationFilter
- Public endpoints: /api/auth/**, /h2-console/**
- All other endpoints require authentication


========================================
10. DEVELOPMENT WORKFLOW
========================================

NAMING CONVENTIONS:

Java (Spring Boot):
- Classes: PascalCase (AuthController, UserRepository)
- Methods: camelCase (registerUser, findByEmail)
- Constants: UPPER_SNAKE_CASE
- Packages: lowercase (com.krinix.controller)

JavaScript/React:
- Components: PascalCase (FactoryDashboard, AddBatteryModal)
- Files: Match component name (FactoryDashboard.jsx)
- Functions: camelCase (handleLogin, fetchBatteries)
- CSS Files: Match component name (Dashboard.css)

COMMON TASKS:

Add New API Endpoint (Spring Boot):
1. Create/update model in model/
2. Create/update repository in repository/
3. Create/update service in service/
4. Create/update controller in controller/
5. Add DTO if needed in dto/

Add New React Component:
1. Create component file in components/
2. Create corresponding CSS file
3. Import and use in parent component
4. Add API calls in services/api.js if needed

TROUBLESHOOTING:

Backend fails:
- Check if port 5000 is available
- Verify Java 17 or Node.js is installed
- Check application.properties or server.js configuration

Frontend fails:
- Check if port 5173 is available
- Run npm install to ensure dependencies are installed
- Verify .env file exists with correct API URL

Login fails:
- Ensure backend server is running first
- Check browser console for errors (F12)
- Verify CORS configuration allows localhost:5173

Database issues (Spring Boot):
- Access H2 console at http://localhost:5000/h2-console
- Check JDBC URL: jdbc:h2:mem:krinixdb
- Verify DataInitializer.java is seeding data correctly


========================================
END OF DOCUMENTATION
========================================

For questions or issues, refer to:
- QUICK_START.md for quick setup
- README.md files in each directory
- START_SERVERS.md for detailed server instructions

Color Scheme Reference:
Primary Orange: ff6b35, f7931e
Primary Blue: 1e88e5
Background: f8f9fa
White: ffffff
