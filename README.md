# Student Profile Management Application

A full-stack **Next.js + MongoDB** application that allows users to view detailed student profiles including skills, projects, case studies, and visual resumes.

The application provides a modern responsive UI where users can browse student cards and view detailed profile pages with portfolio-style information.

---

## 🚀 Live Demo

https://profile-management-sepia-tau.vercel.app/

---

# ✨ Features

* View all student profiles on the homepage
* Click a card to open a detailed student profile
* Portfolio-style profile pages
* Skills dynamically loaded from MongoDB
* Toggle between **Case Studies** and **Projects**
* Embedded **Visual Resume video**
* Downloadable resume for each student
* Responsive design (mobile, tablet, desktop)
* Modern UI with Tailwind CSS
* MongoDB database integration
* API routes built using Next.js App Router

---

# 🛠 Tech Stack

### Frontend

* Next.js 16 (App Router)
* React
* Tailwind CSS

### Backend

* Next.js API Routes
* Node.js
* MongoDB
* Mongoose

### Deployment

* Vercel

---

# 📂 Project Structure

```
app/
 ├── api/
 │    └── profiles/
 │         ├── route.ts
 │         └── [id]/route.ts
 │
 ├── components/
 │    ├── ProfileCard.tsx
 │    ├── ProfileHero.tsx
 │    ├── SkillsSection.tsx
 │    ├── ProjectsSection.tsx
 │    ├── VideoSection.tsx
 │    └── ConnectFooter.tsx
 │
 ├── profile/[id]/page.tsx
 └── page.tsx

lib/
 └── mongodb.ts

models/
 └── Profile.ts

public/
 └── uploads/
      └── resumes/

```

---

# ⚙️ Installation

Clone the repository:

```
git clone https://github.com/your-username/student-profile-management.git
```

Navigate into the project:

```
cd student-profile-management
```

Install dependencies:

```
npm install
```

---

# 🔑 Environment Variables

Create a `.env.local` file in the root directory.

```
MONGODB_URI=your_mongodb_connection_string
```

Example:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-data
```

---

# ▶️ Run the Project

Start the development server:

```
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

# 📊 Database Schema

Each student profile contains:

```
name
avatar
bio
email
phone
location
about
skills[]
projects[]
video
resume
age
gender
pronouns
```

---

# 📱 Responsive Design

The application is fully responsive and works across:

* Mobile devices
* Tablets
* Desktop screens

Tailwind CSS utility classes are used to handle responsive layouts.

---

# ☁️ Deployment

The project is deployed using **Vercel**.

Steps to deploy:

1. Push project to GitHub
2. Import repository into Vercel
3. Add environment variable:

```
MONGODB_URI
```

4. Deploy

---

# 🧑‍💻 Author

Carol Pinto

GitHub: https://github.com/Carol21Pinto

---

# 📄 License

This project is open source and available under the MIT License.
