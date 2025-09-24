# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (uses nodemon for auto-restart)
- **Start production server**: `npm start`
- **Install dependencies**: `npm install`
- **Default port**: 8080 (configurable via PORT environment variable)

## Architecture Overview

### Server Architecture
- **Framework**: Express.js with static file serving
- **Main entry**: `server.js` - handles all route definitions and static asset serving
- **Database**: Supabase integration via `@supabase/supabase-js`
- **Authentication**: JWT-based auth with bcryptjs for password hashing
- **Environment**: Uses dotenv for configuration

### File Structure
- **Routes**: Authentication routes in `routes/auth.js`
- **Controllers**: Business logic in `controllers/authController.js`
- **Middleware**: Authentication middleware in `middleware/auth.js`
- **Frontend**: HTML files in `html/`, CSS in `css/`, JavaScript in `js/`
- **Static Assets**: Images in `image/`

### Dynamic Component System
The application uses a modular component loading system implemented in `js/dashboard-common.js`:

- **Component Pattern**: Each component consists of HTML (in `html/components/`), CSS, and JavaScript files
- **Dynamic Loading**: Components are loaded asynchronously using `fetch()` for HTML and dynamic script/style injection
- **Component Lifecycle**:
  1. HTML content fetched and injected into main container
  2. CSS file dynamically loaded and linked
  3. JavaScript file loaded with defer attribute
  4. Component initialization function called after 100ms timeout

### User Role System
- **Roles**: admin, agency, partner, client
- **Role Detection**: Via URL parameters or localStorage (`getCurrentUserRole()`)
- **Role-based UI**: Elements with `data-role` attributes are shown/hidden based on user role
- **Default Users**: Pre-configured test users for each role (see README.md for credentials)

### Key Components
- **Member Approval**: `loadMemberApproval()` - Admin component for user registration approval
- **Partner Management**: `loadPartnerManagement()` - Partner company management
- **Agency Management**: `loadAgencyManagement()` - Agency management interface
- **Customer Management**: `loadCustomerManagement()` - Customer company management
- **Campaign Approval**: Campaign approval/rejection workflow
- **Schedule Management**: Campaign scheduling interface
- **Payment History**: Financial transaction tracking
- **Revenue History**: Revenue reporting and analytics

### Component Loading Functions
All component loaders follow the pattern:
```javascript
async function loadComponentName() {
  // Fetch HTML
  // Inject into main container
  // Load CSS and JS dynamically
  // Initialize component
}
```

### Authentication Flow
- **Login**: POST `/api/auth/login`
- **Signup**: POST `/api/auth/signup`
- **Profile**: GET `/api/auth/profile` (protected)
- **Password Reset**: POST `/api/auth/reset-password`
- **Logout**: POST `/api/auth/logout` (protected)

## Important Patterns

### Component Development
When creating new components:
1. Create HTML file in `html/components/`
2. Create CSS file in `css/`
3. Create JavaScript file in `js/components/`
4. Add loading function to `dashboard-common.js`
5. Add menu item with appropriate `data-role` attribute

### Route Definitions
All page routes are explicitly defined in `server.js` with `res.sendFile()` calls pointing to specific HTML files.

### Role-based Access Control
Use `data-role` attributes on menu items and UI elements to control visibility based on user roles.

## Environment Setup

- Requires Node.js v14.0.0+
- Uses Supabase for backend services
- Environment variables configured via `.env` file
- Main branch is `0913` (not main/master)