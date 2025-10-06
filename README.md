# DonkeyHub

Welcome to DonkeyHub, a full-stack application for managing your collection of donkeys. This application is built using React for the frontend and powered entirely by a Manifest backend.

## Features

- **User Authentication**: Secure user sign-up and login.
- **Donkey Management**: Full CRUD (Create, Read, Update, Delete) functionality for donkeys.
- **Image Uploads**: Add a photo for each donkey, with automatic thumbnail generation.
- **Ownership Policies**: Users can only edit or delete the donkeys they own.
- **Admin Panel**: A complete, auto-generated admin interface to manage all users, donkeys, and data.

## Getting Started

### Prerequisites

- Node.js and npm (or yarn)
- A running Manifest backend instance for this application.

### Frontend Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173`.

## Accessing the Admin Panel

Each Manifest application comes with a powerful, auto-generated admin panel.

- **URL**: You can access it via the 'Admin Panel' button in the application or by navigating to `/admin` on your backend URL.
- **Default Admin Credentials**:
  - **Email**: `admin@manifest.build`
  - **Password**: `admin`
