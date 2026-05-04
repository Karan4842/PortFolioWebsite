# Karan Kumar - Personal Portfolio

![Portfolio Preview](./hero.png)

A modern, responsive, and high-performance personal portfolio showcasing my projects in AI/ML, Full-Stack Development, and Java.

🌍 **Live Website:** [https://karan-portfolio-511091656590.us-central1.run.app/](https://karan-portfolio-511091656590.us-central1.run.app/)

## 🛠️ Tech Stack
- **Frontend**: React (Vite), React Router DOM
- **Styling**: Vanilla CSS (Glassmorphism & Premium UI Design)
- **Icons**: React Icons
- **Deployment**: Google Cloud Run (Docker + Nginx)

## ✨ Features
- **Dynamic Routing**: Seamless, instant navigation between Home, Skills, Projects, Certifications, and Contact.
- **Premium Aesthetics**: Custom glowing background blobs, floating animations, and glass-card layouts.
- **Responsive Design**: Fully optimized for mobile phones, tablets, and desktop monitors.

## 🚀 Local Development
1. Ensure you have Node.js (v20 or higher) installed.
2. Clone the repository and navigate into the folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```

## ☁️ Cloud Deployment
This project includes a custom `Dockerfile` that uses a multi-stage build to compile the React code and serve the static files via Nginx. It is fully optimized for **Google Cloud Run**.
