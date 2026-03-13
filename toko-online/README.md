# Toko Online - Online Store Application

A complete web-based store application integrated with Google Sheets as the database.

## Features

- Product catalog with search and filtering
- Shopping cart and checkout
- Admin dashboard for managing products, categories, orders, and customers
- Responsive design for mobile and desktop
- Google Sheets integration for data storage

## Setup Instructions

### 1. Google Sheets Setup

1. Create a new Google Sheet
2. Create the following sheets with headers:

**Products Sheet:**
```
ID, Name, Description, Price, Stock, Category, ImageURL, CreatedAt, UpdatedAt
```

**Categories Sheet:**
```
ID, Name, Description
```

**Customers Sheet:**
```
ID, Name, Email, Phone, Address, CreatedAt
```

**Orders Sheet:**
```
ID, CustomerID, OrderDate, Status, Total
```

**OrderItems Sheet:**
```
OrderID, ProductID, Quantity, UnitPrice
```

### 2. Google Apps Script Setup

1. Open the Google Sheet
2. Go to Extensions > Apps Script
3. Copy the content from `gas/Code.gs` into the script editor
4. Save the project
5. Deploy as a web app:
   - Click "Deploy" > "New deployment"
   - Select type "Web app"
   - Execute as "Me"
   - Who has access: "Anyone"
   - Deploy
6. Copy the deployment URL and replace `YOUR_SCRIPT_ID` in `js/app.js` and `js/admin.js`

### 3. Frontend Deployment

Host the HTML, CSS, and JS files on a web server. For example:

- Upload to GitHub and enable GitHub Pages
- Or use any static hosting service

### 4. Admin Access

The default admin password is `admin123`. Change it in `js/login.js` for security.

## Usage

- Store front: `index.html`
- Admin dashboard: `admin.html` (requires login)

## Security Notes

- Change the admin password in `js/login.js`
- The Google Apps Script is set to "Anyone" access for simplicity, but consider restricting it in production
- Add proper authentication for admin access if needed

## Development

To modify the application:

1. Edit the HTML, CSS, and JS files as needed
2. Update the Google Apps Script code
3. Redeploy the GAS web app after changes
4. Update the API_BASE URL in JS files if the deployment URL changes