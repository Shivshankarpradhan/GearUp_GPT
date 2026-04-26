🚀 GearUp GPT

Voice-Based Resume Builder for Blue-Collar Workers

📌 Overview
GearUp GPT is a full-stack MERN application that helps users create professional resumes using voice input.
The platform is designed especially for blue-collar workers (drivers, electricians, helpers, etc.) who may find it difficult to type or use complex digital tools. Users can simply speak their details, and the system converts them into a structured, job-ready resume.

🎯 Problem Statement

Many job seekers struggle with:
Typing resumes on mobile devices
Lack of technical knowledge
Complex resume-building platforms

This problem is more significant for blue-collar workers, limiting their access to better job opportunities.

💡 Solution

GearUp GPT simplifies resume creation by enabling:

🎤 Voice-based input instead of typing
🤖 Automatic conversion of speech to text
📄 Structured resume generation
📱 Simple and user-friendly interface
✨ Features
🎤 Voice-Based Resume Builder
📄 Resume Generation (structured format)
🧠 AI-based text formatting
🔐 User Authentication
📊 User Dashboard
⚡ Fast and responsive UI

🛠️ Tech Stack
Frontend
React.js
Tailwind CSS
Framer Motion
Backend
Node.js
Express.js
Database
MongoDB
Tools & APIs
Speech-to-Text API
Gemini / OpenAI API
Multer (file handling)

📂 Project Structure
GearUp_GPT/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│
├── .gitignore
├── README.md
└── package.json

⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/Shivshankarpradhan/GearUp_GPT.git
cd GearUp_GPT
2. Setup Backend
cd backend
npm install

Create a .env file inside the backend folder:
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
GEMINI_API_KEY=your_api_key

Run backend:
npm start
3. Setup Frontend
cd frontend
npm install
npm run dev

🔐 Environment Variables
Variable	Description
MONGO_URI	MongoDB connection string
JWT_SECRET	Secret key for authentication
GEMINI_API_KEY	API key for AI processing

🚀 Future Enhancements
🌐 Multi-language voice support (Hindi, Odia)
📱 Mobile-first optimization
📄 Multiple resume templates
🤝 Job recommendation system
🤝 Contribution

Contributions are welcome!
Feel free to fork the repository and submit a pull request.

📧 Contact

Shiv Shankar Pradhan
📍 India
💼 MERN Stack Developer
