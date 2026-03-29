# babel@um - University Digital Archive Dashboard

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

## 📖 Overview
**babel@um** is a modern, AI-enhanced web application designed specifically for universities. It serves as a centralized, intelligent knowledge base where students, researchers, and lecturers can seamlessly search, explore, and contribute academic research papers and projects.

Powered by the Google Gemini API, babel@um goes beyond traditional archives by offering AI-driven insights, semantic search capabilities, and automated content generation to accelerate academic research.

## ✨ Key Features
- **Intelligent Semantic Search:** Find conceptually relevant projects and papers even if they don't share exact keywords, powered by Gemini.
- **AI-Powered Summarization:** Automatically generate concise academic abstracts and metadata from uploaded documents.
- **Interactive Knowledge Chat:** Ask questions and converse directly with the knowledge base to understand complex projects faster.
- **Automated Citations:** Instantly generate accurate citations in multiple formats (APA, MLA, BibTeX) for any project.
- **Dynamic System Diagrams:** Automatically generate visual Mermaid.js data flow diagrams (DFD) and context diagrams from project descriptions.
- **Modern UI/UX:** A fully responsive, accessible, and clean interface built with React and Tailwind CSS.

## 🛠️ Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS, Lucide React
- **Build Tool:** Vite
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Diagramming:** Mermaid.js

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy the `.env.example` file to `.env` and add your Gemini API key.
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 💡 Usage
- **Search:** Use the main search bar to find projects by title, author, or semantic meaning.
- **Explore:** Browse through different university departments and recent uploads.
- **Project Details:** Click on any project to view its abstract, generate citations, view AI-generated system diagrams, or chat with the AI about the project's specifics.

## 👨‍💻 Author
- **IrtizaAziz** (irtizaazizofficial@gmail.com)

## 📄 License
This project is licensed under the MIT License.
