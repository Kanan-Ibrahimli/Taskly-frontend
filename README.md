# Taskly-Kanan

This is a task management application built with React, TypeScript, and other modern technologies, designed for teams to manage tasks efficiently.

# Technologies

- **React**
- **TypeScript**
- **Vite**
- **React Hook Form**
- **Zod** (for validation)
- **Redux Toolkit**

# Setup

1. Clone the repository:

   git clone https://git@gitlab.nixdev.co:quasar/yourusername/trello-kanan.git

2. Install dependencies:

   yarn install

3. Start the development server:

   yarn dev

   The app will be available at your localhost.

# Run Tests

To run tests:

yarn test

# Linting and Formatting

To fix code formatting :

yarn format --fix

---

To run linting checks:

yarn lint

# CI / CD

Here's a section you can add to your README file to describe your CI/CD pipeline.

---

### Continuous Integration / Continuous Deployment (CI/CD)

This project uses a GitLab CI/CD pipeline to ensure code quality and stability. Every time a change is pushed to the repository, the pipeline automatically runs through the following stages: Install, where all project dependencies are installed once, and the node_modules directory is cached for use by subsequent jobs; ESLint, where the code is checked for any linting errors or code style issues and Test, where all automated tests are executed to verify that the code functions correctly and that no existing functionality has been broken.The pipeline will only succeed if all of these stages pass, guaranteeing that only high-quality, stable code is merged into the main branches.

# Import order

To maintain consistency and readability, the imports within each file are strictly organized. A single blank line separates each group of imports. The hierarchy is as follows:

1. External dependencies: Libraries and hooks from outside the project, such as React and other third-party libraries.
2. Internal dependencies: Project-specific files, including custom components, hooks, and utilities.
3. Stylesheets: CSS or Sass files for component styling.
4. Assets: Images, fonts, and other static files.

# Component Hierarchy

The logic within each component is also structured in a specific order to improve clarity and maintainability. Component logic begins with state declarations. This is immediately followed by refs. Next, all other variables and constants are declared. Following these, any custom hooks are called. The function declarations come after the hooks. Finally, component lifecycle methods are defined before the main return statement, which contains the component's JSX.
