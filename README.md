# Libréa — Library Management Frontend

Libréa is a browser-based library catalogue and management interface built with HTML, CSS, and JavaScript. It provides a public-facing catalogue, student login and registration, book reservations, library reviews, and an administration area. The project uses local JSON seed data and browser `localStorage` for client-side state.

Repository: [haouyaibtissem/Libr-a](https://github.com/haouyaibtissem/Libr-a)

## Objectives

- Present a searchable and filterable library catalogue.
- Allow students to register, sign in, and reserve available books.
- Give administrators tools to manage books, users, reservations, and reviews.
- Demonstrate a responsive, animated library interface without a separate frontend framework or database.
- Keep catalogue and application state usable directly in the browser.

## Main Features

### Student and guest features

- Browse featured books and the complete catalogue.
- Search by title, author, or category.
- Filter by category and availability and sort the catalogue.
- View book details.
- Switch between light and dark themes.
- Register or log in with credentials stored in the project/client state.
- Submit library reviews with a name, rating, and comment.
- Reserve an available book for a pick-up date.
- View active reservations and cancel reservations that are still pending.
- Access an account side menu, genre browsing, and favourites.

### Administrator features

- Access a dedicated [admin.html](admin.html) dashboard.
- View totals for users, reservations, reviews, and books.
- Manage books: add, edit, and delete catalogue entries.
- Manage users: search, block/unblock, and delete students.
- Manage reservations: filter and update statuses.
- Review and delete submitted library reviews.
- Use the administration navigation and theme controls.

## Technologies Used

| Technology | Use |
| --- | --- |
| HTML5 | Application pages and semantic structure |
| CSS3 | Layout, components, themes, animations, and responsive styles |
| Vanilla JavaScript | Application logic, DOM rendering, and interactions |
| JSON | Seed catalogue, user, and reservation data |
| Browser `localStorage` | Persistent client-side books, users, reservations, session, theme, favourites, and reviews |
| Node.js built-in `http` and `fs` modules | Optional static server and `/api/register` endpoint |
| GSAP and ScrollTrigger | Page motion and scroll-triggered animation |
| Lenis | Smooth scrolling |
| Font Awesome | Interface icons |
| Google Fonts / Lora | Typography |
| VS Code Live Server | Recommended local development server |

No package manifest, build tool, database, or frontend framework is included in the repository. External browser libraries are loaded from CDNs in the HTML pages.

## Project Structure

```text
libréa/
├── index.html                 # Main Libréa application entry point
├── admin.html                 # Standalone administrator dashboard
├── server.js                  # Optional Node.js static server and registration API
├── README.md                  # Project documentation
├── .vscode/
│   └── settings.json          # Live Server port configuration (5501)
├── css/
│   ├── style.css              # Main application styles
│   ├── responsive.css         # Responsive application rules
│   ├── user.css               # User-focused components/styles
│   ├── admin.css              # Main administrator dashboard styles
│   ├── admin-responsive.css   # Responsive administrator styles
│   ├── admin-pages.css        # Administration page components
│   ├── review.css             # Review and guestbook presentation
│   └── wow.css                # Additional catalogue and decorative effects
├── js/
│   ├── bootstrap.js           # Loads seed JSON and application scripts
│   ├── app.js                 # Main catalogue, account, reservation, and admin-page logic
│   ├── motion.js              # GSAP/Lenis motion setup
│   ├── wow.js                 # Decorative interface behavior and additional runtime catalogue entries
│   ├── admin.js               # Standalone dashboard data loading and rendering
│   ├── user.js                # Student user-table behavior used by the application
│   └── review.js              # Library review helpers
├── data/
│   ├── books.json             # Seed catalogue
│   ├── users.json             # Seed users
│   └── reservations.json      # Seed reservations (currently an empty array)
└── images/
    ├── banner.jpg
    ├── footer.png
    ├── logo-itc.png
    ├── sidebar.jpg
    └── library_files/         # Saved/downloaded ancillary CSS, script, HTML, and image files
```

The files under `images/library_files/` are not referenced as the application's primary entry assets by the inspected HTML/CSS entry points.

## Data and Persistence

The application seeds:

- Books from `data/books.json`.
- Users from `data/users.json`.
- Reservations from `data/reservations.json` and/or the `itc-reservations` browser storage key.

Application state is primarily stored under keys such as `itc-books`, `itc-users`, `itc-reservations`, `itc-session`, `itc-theme`, `itc-fav-*`, and `library-reviews`. Browser storage is origin-specific; clearing site data resets the browser-managed state.

The following seed accounts are present in `data/users.json`:

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@itc.com` | `student123` |
| Admin | `admin@itc.com` | `admin123` |

These credentials are seed/demo data contained in the project, not a production authentication system.

## Installation and Setup

### Prerequisites

- A modern browser.
- VS Code.
- The VS Code **Live Server** extension for the recommended setup.
- Optional: Node.js, if using `server.js`.

### Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/haouyaibtissem/Libr-a.git
   cd Libr-a
   ```

2. Open the project folder in VS Code.
3. Install the Live Server extension if it is not already installed.
4. Open `index.html`.
5. Start Live Server using **Go Live** or the VS Code command palette.
6. Open the address provided by Live Server. The workspace setting is configured for port `5501`, commonly producing:

   ```text
   http://127.0.0.1:5501/
   ```

The JSON files are loaded with `fetch()`, so opening `index.html` using a `file://` URL is not the recommended setup.

## Running with Node.js

From the project root:

```bash
node server.js
```

The server listens on port `8000` and is available at:

```text
http://localhost:8000
```

`server.js` serves project files and exposes `POST /api/register`. Registration data is written to `data/users.json`; user-facing application state is still also managed in browser `localStorage`.

When the Node server is used for registration, keep it running and open the project through `http://localhost:8000`, rather than Live Server, if the `/api/register` request needs to reach this server.

## Live Server with VS Code

1. Open the project root folder in VS Code.
2. Make sure `.vscode/settings.json` is present.
3. Open `index.html` or `admin.html`.
4. Right-click the page and select **Open with Live Server**, or use **Go Live** from the status bar.
5. The configured Live Server port is `5501`.
6. Use `index.html?page=admin-users`, `index.html?page=admin-reservations`, `index.html?page=admin-reviews`, or `index.html?page=admin-books` for the corresponding in-app administration pages after signing in as an administrator.

## Application Areas

### Landing page

- Featured books, category browsing, search, decorative shelves, and library review form.

### Catalogue

- Search, category and availability filters, sorting, book cards, and details.

### Accounts

- Login and registration, student session, account menu, logout, and favourites.

### Reservations

- Pick-up date selection, active reservation tracking, pending cancellation, and administrator status updates.

### Administration

- Dashboard and management views for users, reservations, reviews, and books.

## Screenshots

> Add final application screenshots here once available.

### Landing Page

![Libréa landing page placeholder](screenshots/landing-page.png)

### Catalogue

![Libréa catalogue placeholder](screenshots/catalogue.png)

### Book Details and Reservation

![Libréa reservation placeholder](screenshots/reservation.png)

### Administration Dashboard

![Libréa administration dashboard placeholder](screenshots/admin-dashboard.png)

### Reviews

![Libréa reviews placeholder](screenshots/reviews.png)

## Netlify Deployment

The project can be considered for deployment as a static Netlify site because its main interface consists of HTML, CSS, JavaScript, JSON, and image assets.

Suggested static deployment flow:

1. Push the repository to GitHub.
2. In Netlify, create a new project from the repository.
3. Set the publish directory to the project root (`.`).
4. Do not configure a build command unless a build process is added later.
5. Deploy.

Important limitations in the current repository:

- No `netlify.toml` or Netlify redirect/function configuration is included.
- `server.js` is a Node.js process and is not executed by a standard Netlify static deployment.
- `/api/register` is not available through Netlify static hosting unless serverless functions or another backend deployment is added.
- The front end depends on JSON fetched over HTTP and CDN-hosted browser libraries.
- External cover URLs and CDN resources require network access.

For a Netlify static deployment, the user interface and browser-managed `localStorage` data can work, subject to the above dependencies, but the current Node registration endpoint would require a separate backend or a Netlify implementation that does not exist in this project.

## Future Improvements

The following are proposed improvements and are not implemented in the current repository:

- Replace browser-storage/demo credentials with secure backend authentication and password hashing.
- Add a persistent server/database-backed data layer.
- Add Netlify Functions or another deployed API for registration and data operations.
- Define environment-based configuration and a Netlify configuration file.
- Add automated tests and a project build/lint workflow.
- Improve password and session security.
- Synchronize data across devices and users.
- Add server-side validation and authorization for every data operation.
- Add cover-image upload and storage.
- Expand review moderation and reservation history.
- Add end-to-end, accessibility, and cross-browser testing.

## Author and Project Information

- **Project:** Libréa
- **Repository:** [haouyaibtissem/Libr-a](https://github.com/haouyaibtissem/Libr-a)
- **Repository owner:** [haouyaibtissem](https://github.com/haouyaibtissem)
- **Associated branding/contact visible in the project:** IT Community of Blida (`contact.itc.blida@gmail.com`)

The repository does not contain a separate license file. License terms should be clarified before reuse or redistribution.
