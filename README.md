# Apepic 🐵

Apepic is a **Next.js 15** + **OpenAI API** powered image generation website that allows users to upload images, automatically generate optimized prompts, and create AI-generated images.

## ✨ Features
- **Image Upload & Analysis**: Upload any image and extract visual keywords automatically.
- **Prompt Generation**: Generate optimized English prompts based on extracted features.
- **One-Click Image Generation**: Use OpenAI DALL·E / GPT-4o Vision to generate images.
- **Easy Deployment**: Fully compatible with Vercel for automated deployment.

## 📦 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Backend API**: Next.js API Routes
- **AI API**: OpenAI API

## 🚀 Local Development
1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/apepic.git
   cd apepic
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables  
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
   ```

4. Start the development server
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deploying to Vercel
1. Push your code to GitHub.
2. Log in to [Vercel](https://vercel.com/) and **Import Git Repository**.
3. In **Environment Variables**, add:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
   ```
4. Click **Deploy** to get your live site (e.g., `https://apepic.vercel.app`).

## 📄 License
This project is licensed under the MIT License.
# apepic
