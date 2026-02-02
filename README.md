# ThinkUp Landing Page

    This is the standalone marketing landing page for ThinkUp, a project idea generator for student developers.

    ## Project Description
    ThinkUp generates tailored project ideas for student developers across various domains (web, mobile, games, software) based on their skills, interests, and study level. Users can create accounts to save and organize their generated ideas.

    ## Technology Stack
    - **Frontend**: React.js
    - **Styling**: Tailwind CSS
    - **Build Tool**: Vite

    ## Getting Started

    ### Prerequisites
    - Node.js (v18 or higher)
    - npm (v8 or higher)
    - Docker and Docker Compose (for containerized deployment)

    ### Local Development

    1.  **Install Dependencies**:
        ```bash
        npm install
        ```
    2.  **Start Development Server**:
        ```bash
        npm run dev
        ```
        The application will be available at `http://localhost:3000`.

    ### Building for Production

    ```bash
    npm run build
    ```
    This will create a `dist` directory with the production-ready static files.

    ## Docker Deployment

    To run the application using Docker Compose:

    1.  **Build and Run Containers**:
        ```bash
        docker-compose up --build -d
        ```
        This command will:
        - Build the frontend Docker image.
        - Start the frontend service in detached mode.

    2.  **Access the Application**:
        The landing page will be accessible at `http://localhost:3000`.

    3.  **Stop Containers**:
        ```bash
        docker-compose down
        ```

    ## Brand Guidelines
    - **Logo**: Primary logo is `https://storage.googleapis.com/lexis-ia.firebasestorage.app/users/SJEo27e7kKcf4P6ZuyPzZX5Qsjy2/projects/0b9ee697-593d-4457-8698-f108c3f8f415/logos/logo-primary.svg`
    - **Colors**:
        - Primary: `#6a11cb`
        - Secondary: `#2575fc`
        - Accent: `#ff5858`
        - Background: `#ffffff`
        - Text: `#191970`
    - **Fonts**:
        - Heading: `'Exo 2'`, sans-serif
        - Body: `'Roboto'`, sans-serif