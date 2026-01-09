<div align="center">
  <img src="/public/logo.png" alt="Ditanyain Dashboard" width="160" />

# Ditanyain Dashboard

</div>

## ❓ About This Project

This repository contains **client-side code only** and is responsible for
providing administrative capabilities. The dashboard communicates directly with the [Ditanyain Back-End](https://github.com/Ditanyain/ditanyain-backend) service.

> ⚠️ **Repository Notice**  
> This repository is a **sanitized copy** of the Ditanyain Dashboard codebase. Certain internal logic, configuration, and sensitive data have been modified or removed to **protect internal company information**.

## 💻 Built With

<img src="https://skillicons.dev/icons?i=nodejs,typescript,vite,react,tailwindcss" height="48">

## 🚀 Getting Started

### Prerequisites

Before running the project, ensure you have:

- [Node.js](https://nodejs.org/) (LTS recommended, min v18.x)
- Node Package Manager (npm)
- Access to **[Ditanyain Back-End API](https://github.com/Ditanyain/open-backend)**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Ditanyain/open-dashboard.git
   cd open-dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a .env file in the project root:

   ```
   VITE_BACKEND_BASE_URL=https://your-backend.com
   ```

   Adjust the value according to your back-end environment.

4. **Run the development server**

   ```bash
   npm run dev
   ```

The dashboard will be available at http://localhost:5173 by default.

### 🔐 Default Administrator Credentials

For development and initial setup purposes, the dashboard is configured
with the following **default administrator account**:

```text
Email    : superuser@email.com
Password : SuperSecretP@ssw0rd
```

You **MUST** change account credentials before releasing this dashboard to prevent unauthorized access.

## 👥 Contributors

<p>
    <a href="https://github.com/gbagush">
        <img src="https://github.com/gbagush.png" width="48" />
    </a>
</p>
