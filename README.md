# 📚 Study Partner AI

Your Personal AI-Powered Learning Companion

« Don't just read your study material. Understand it, interact with it, and master it. »

Study Partner AI is an intelligent learning workspace designed to make studying more interactive, structured, and effective.

Instead of switching between documents, notes, flashcard applications, and separate AI chatbots, students can bring their learning materials into one unified environment.

Study Partner AI transforms uploaded study resources into structured knowledge, interactive AI tutoring sessions, revision materials, and personalized learning experiences.

Whether you're preparing for university examinations, understanding complex concepts, revising important topics, or exploring something new, Study Partner AI aims to make the entire learning journey easier and more organized.

---

# 🌟 What Makes Study Partner AI Different?

Traditional study workflows often leave students managing multiple disconnected resources.

Study Partner AI brings these experiences together through a document-aware learning environment where uploaded materials become the foundation for understanding, revision, and interaction.

The goal is simple: turn passive study material into active learning.

---

# 🚀 Core Features

# 📂 1. Intelligent Study Material Processing

Bring your study resources into one centralized workspace.

Study Partner AI supports importing:

- PDF documents
- Microsoft Word documents (".docx")
- PowerPoint presentations (".pptx")
- Excel spreadsheets (".xlsx")
- Plain text files (".txt")

Once uploaded, supported materials are processed and made available for AI-powered learning workflows.

What students can do:

- Import lecture notes and academic resources.
- Extract and organize document content.
- Build a reusable collection of study materials.
- Access previously uploaded documents and their associated analysis.

# 🧠 2. AI-Powered Document Understanding

Turn lengthy academic materials into structured, easier-to-understand information.

Study Partner AI analyzes uploaded learning resources and generates educational insights, including:

- Document Overview: Understand the main subject and purpose of the material.
- Key Concepts: Identify important concepts and ideas.
- Topic Breakdown: Organize content into meaningful learning sections.
- Missing Information: Highlight areas where additional explanations or information may be useful.
- Suggested Topics: Discover related concepts worth exploring further.

Rather than simply summarizing an entire document, the objective is to help students understand its structure and identify what deserves their attention.

# 💬 3. AI Tutor — Learn Through Conversation

Every student learns differently. Sometimes reading an explanation isn't enough.

The AI Tutor provides an interactive conversational learning experience built around the student's uploaded study materials.

Students can:

- Ask questions about their learning resources.
- Request explanations of difficult concepts.
- Explore topics through follow-up questions.
- Clarify confusing sections of academic material.
- Request simplified explanations of complex subjects.
- Use conversational interaction to reinforce understanding.

The tutor uses available document context to make responses more relevant to the student's learning material.

Think of it as having a study companion available whenever you need help understanding something.

# 🗂️ 4. AI-Generated Study Resources

Transform learning material into additional revision resources.

Study Partner AI includes an AI-powered resource generation system that helps students create and manage educational materials.

The toolkit supports:

- Generating structured study resources.
- Creating and editing validated JSON-based learning content.
- Exporting generated toolkit resources.
- Maintaining generated resources alongside saved study documents.

The aim is to reduce the time spent manually preparing revision materials and give students more ways to interact with what they learn.

# 🃏 5. Flashcards & Active Revision

Move beyond repeatedly reading the same notes.

Study Partner AI supports flashcard-based learning resources to help students revisit important concepts and reinforce their understanding.

Students can use generated study resources for more focused revision and maintain their learning materials within the same workspace.

# 📊 6. Learning Progress & Resource Management

Keep study materials and learning resources organized.

The application maintains a persistent local database containing:

- Uploaded documents and original files.
- Extracted document content.
- AI-generated document analysis.
- Generated study resources.
- Quiz results.
- The latest AI Tutor chat session.

This creates a centralized study environment where students can return to their existing learning materials instead of starting from scratch every time.

---

# 🔄 How Study Partner AI Works

The platform follows a simple learning workflow:

          +--------------------------+
          |       STUDENT            |
          |  Uploads Study Material  |
          +--------------------------+
                       |
                       v
          +--------------------------+
          |    MATERIAL PROCESSING   |
          |  Extract & Organize Data |
          +--------------------------+
                       |
                       v
          +--------------------------+
          |   AI DOCUMENT ANALYSIS   |
          |                          |
          |  Overview                |
          |  Key Concepts            |
          |  Topic Breakdown         |
          |  Suggested Topics        |
          +--------------------------+
                       |
                       v
          +--------------------------+
          |    INTERACTIVE LEARNING  |
          |                          |
          |  AI Tutor                |
          |  Concept Exploration     |
          |  Follow-up Questions     |
          +--------------------------+
                       |
                       v
          +--------------------------+
          |    STUDY RESOURCE KIT    |
          |                          |
          |  Flashcards              |
          |  Revision Resources      |
          |  Quiz Results            |
          +--------------------------+
                       |
                       v
          +--------------------------+
          |     CONTINUOUS LEARNING  |
          |  Review & Reinforce      |
          +--------------------------+

---

# 🎯 Designed for Students

Study Partner AI is designed to support different academic learning activities.

Learning Scenario| How Study Partner AI Helps
University Examination Preparation| Analyze notes and identify important concepts
Understanding Difficult Subjects| Get interactive AI-powered explanations
Studying Long Documents| Generate structured overviews and topic breakdowns
Quick Revision| Use generated learning resources and flashcards
Exploring New Topics| Discover suggested topics and related concepts
Organizing Study Material| Maintain documents and learning resources in one workspace

---

# 🏗️ Technology & Architecture

Study Partner AI combines a modern web application architecture with AI-powered educational workflows.

Component| Technology| Responsibility
Frontend| React| Interactive learning interface
Build Tool| Vite| Development and production builds
Backend| Node.js + Express| Application logic and API services
AI Integration| Google Gemini| Document analysis, tutoring and resource generation
Database| SQLite| Persistent application data
File Processing| Document-specific processing libraries| Extracting supported file content
API Communication| REST APIs| Frontend and backend interaction

Architecture Overview

              +---------------------------+
              |       STUDENT             |
              +---------------------------+
                           |
                           v
              +---------------------------+
              |     REACT + VITE UI       |
              |                           |
              |  Study Workspace          |
              |  AI Tutor                 |
              |  Study Resources          |
              +---------------------------+
                           |
                           v
              +---------------------------+
              |      EXPRESS API          |
              |                           |
              |  Document Processing      |
              |  AI Request Management    |
              |  Resource Management      |
              +---------------------------+
                     |             |
             +-------+             +-------+
             |                             |
             v                             v
    +-------------------+        +-------------------+
    |    GEMINI AI      |        |   SQLITE DATABASE |
    |                   |        |                   |
    | Document Analysis |        | Documents         |
    | AI Tutoring       |        | Analysis          |
    | Resource Creation |        | Resources         |
    +-------------------+        | Quiz Results      |
                                 | Chat Session      |
                                 +-------------------+

---

# 🛠️ Installation & Setup

Requirements

- Node.js 22.13 or later.
- npm.
- A Google Gemini API key for AI-powered features.

1. Clone the Repository

git clone https://github.com/B-Shiva-Ganesh/StudyPartnerAI.git

cd StudyPartnerAI

2. Configure Environment Variables

Create your local environment file using the provided template:

if (!(Test-Path .env)) {
    Copy-Item .env.example .env
}

Add your Gemini API key to ".env":

GEMINI_API_KEY=your_api_key_here

The API key remains on the server and is not intended to be exposed to the frontend.

3. Install Dependencies

npm ci

4. Launch the Application

npm run dev

Open:

http://localhost:5173

The development command starts the Express backend with Vite middleware, allowing the frontend and API to operate together.

Production Build

npm run build
npm start

The Express server serves the production frontend and exposes the application API.

---

# 🐳 Docker Deployment

Study Partner AI also supports containerized deployment.

Configure the Gemini API key through the deployment environment or an ignored ".env" file, then execute:

docker compose up --build -d

Persistent application data is stored in a named Docker volume.

The database should be backed up and restored while the application is stopped to preserve SQLite consistency.

---

# 🧪 Development & Verification

The project includes development checks and automated tests.

Run the following commands before deploying changes:

npm run lint
npm test
npm run build

API Overview

The backend exposes endpoints for the application's core learning workflows.

Endpoint| Purpose
"GET /api/health"| Application health check
"POST /api/study/parse"| Process uploaded study material
"POST /api/study/analyze-material"| Analyze academic content
"POST /api/study/chat"| Interactive AI Tutor
"POST /api/study/generate-tool"| Generate study resources
"GET /api/study/documents"| Retrieve saved documents
"DELETE /api/study/documents/:id"| Delete a document
"GET /api/study/resources"| Retrieve saved resources
"POST /api/study/resources"| Save a study resource
"DELETE /api/study/resources/:id"| Delete a study resource

---

# 🔐 Privacy & Security

Study Partner AI is designed with server-side AI credential handling and persistent local application storage.

- Gemini API credentials are maintained in server-side environment variables.
- API credentials should never be committed to source control.
- Uploaded documents and application records are stored in the configured SQLite database.
- Database and upload storage locations can be configured through environment variables.
- Docker deployments support persistent storage through named volumes.

Deployment limitation: The current application does not implement user authentication or per-user data ownership. It is intended for trusted single-user environments and should not be exposed to untrusted users until appropriate authentication, authorization, and resource controls are implemented.

---

# ⚠️ Current Limitations

Study Partner AI is an evolving project. The following capabilities are not yet fully implemented:

- PDF OCR and visual understanding of diagrams.
- Extraction and preservation of embedded document images.
- Complete preservation of PowerPoint speaker notes.
- Fully structured PDF table extraction.
- Dedicated PowerPoint export functionality.
- Advanced flashcard deck management.
- User authentication and multi-user data isolation.
- Automatic migration of documents from the earlier browser-only LocalStorage version.

These limitations represent opportunities for future development.

---

# 🔭 Future Vision

Study Partner AI is envisioned as more than a document summarizer or an AI chatbot.

The long-term goal is to develop a comprehensive personal learning ecosystem that understands a student's learning materials, supports their individual study journey, and helps them progress from unfamiliarity to mastery.

Potential future directions include:

- Personalized Learning Paths: Organize learning around individual goals, subjects, and academic requirements.
- Intelligent Assessment: Generate practice questions and evaluate conceptual understanding.
- Adaptive Revision: Help students identify areas that need additional attention.
- Advanced Document Intelligence: Improve the understanding of diagrams, tables, illustrations, and complex academic documents.
- Expanded Learning Resources: Introduce richer flashcard, quiz, and revision experiences.
- Learning Analytics: Provide meaningful insights into study activity and learning progress.
- Multi-Subject Support: Extend the platform across academic disciplines and learning environments.

The broader vision is to make high-quality, interactive AI-assisted learning more accessible and organized for students.

---

# 🤝 Contributing

Study Partner AI is an evolving project, and contributions that improve its educational value, technical architecture, and usability are welcome.

Ideas, feature suggestions, bug reports, and improvements to documentation are appreciated.

Whether you're interested in AI integration, frontend development, backend engineering, educational technology, or user experience, there are opportunities to contribute.

---

# 📜 License

See the repository's license file for applicable licensing terms.

---

# Study Partner AI

« Learn smarter. Understand deeper. Achieve more. »