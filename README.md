# Project Management System

## Overview
This project is a simple project management system that includes user authentication features. It provides a user-friendly interface with navigation between different pages, including a welcome page, sign-in page, and sign-up page.

## Features
- **Welcome Page**: A landing page that welcomes users and provides navigation options to sign in or sign up.
- **Sign In Page**: A page where existing users can enter their credentials to access their accounts.
- **Sign Up Page**: A page for new users to create an account by providing necessary information.

## Project Structure
```
project-management-system
├── src
│   ├── pages
│   │   ├── WelcomePage.tsx
│   │   ├── SignInPage.tsx
│   │   └── SignUpPage.tsx
│   ├── components
│   │   └── Navigation.tsx
│   ├── App.tsx
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd project-management-system
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the application:
   ```
   npm start
   ```

## Technologies Used
- React
- TypeScript
- React Router (for navigation)

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.