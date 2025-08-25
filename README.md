# Jobpilot – Full Stack Web Application

A modern platform built with the **MERN stack**, designed to connect employers and candidates seamlessly for job opportunities.

---

## 🌟 Table of Contents

- [🎯 Project Objective](#-project-objective)
- [🚀 Features](#-features)
- [🛠️ Technologies Used](#-technologies-used)
- [📁 Project Structure](#-project-structure)
- [🖼️ Screenshots](#-screenshots)
- [👩‍💻 The Team](#-the-team)
- [📦 Installation & Getting Started](#-installation--getting-started)
- [📌 Notes](#-notes)
- [💡 License](#-license)

---

## 🎯 Project Objective

To build an intuitive and responsive web platform that helps users find jobs and employers connect with candidates remotely, offering:

- Remote CV submission  
- Direct candidate-employer communication  
- Access to job postings in different locations  
- A fast and efficient recruitment process  

---

## 🚀 Features

- **Home Page**
  - When logged in: Displays `Your username`, `Post Job`, and `Logout` button.  
  - When logged out: Displays `Sign In` button.  
  - Includes a search bar for job title & location.  

- **Middleware**
  - Prevents unauthorized access to the "Find Job" page without login.

- **Authentication Pages**
  - Secure `Sign Up` and `Sign In` with cookies and hashed passwords.

- **Find Job Page**
  - Displays all job listings.  
  - Click on a post to view job details.  
  - Contact the employer and send CV via **Nodemailer**.

---

## 🛠️ Technologies Used

### Frontend

- **Next.js** (with Hooks)  
- **TypeScript**  
- **Tailwind CSS**  
- **ShadCn**  
- **Radix UI**  
- **Lucid React Icons**  

### Backend

- **Node.js**  
- **Express.js**  
- **MongoDB** + **Mongoose**  
- **Authentication**:  
  - `bcrypt`  
  - `cors`  
  - `cookie-parser`  
- **Nodemailer** (for email communication)
- **multer**  (upload file)

### Others

- **MongoDB Atlas**  
- **Postman** – API testing  
- **Git & GitHub** – version control  

---

## 📁 Project Structure

```bash
project-root/
│
├── api/                    # Backend application
│   ├── models/             
│   ├── routes/             
│   ├── controllers/        
│   ├── config/              
│   └── index.js           
│
├── my-app/                 # Frontend (Next.js)
│   ├── public/
│   └── src/
│       ├── app/ 
│       ├── components/        
│       ├── hooks/          
│       ├── lib/
│       └── middleware.ts       
│
├── README.md
└── package.json
```

---

## 🖼️ Screenshots

<div style="display:flex; flex-direction: column; align-items: center; margin:30px 0px">
    <img src="./emploitic-clone/public/01_Homepage.png" alt="Home Page" width="600"   style="border-radius:16px"/>
    <br/>
    <img src="./emploitic-clone/public/07_Find Job.png" alt="Platform Dashboard" width="600" style="border-radius:16px"/>
    <br/>
    <img src="./emploitic-clone/public/jobdetails.png" alt="Job Detail View" width="600" style="border-radius:16px"/>
</div>

---

## 👩‍💻 The Team

- **Kheniene Ghada**  

---

## 📦 Installation & Getting Started

### Backend
```bash
cd jobs-api
npm install
npm run dev
```

### Frontend
```bash
cd emploitic-clone
npm install
npm run dev
```

---

## 📌 Notes

- **MongoDB** must be running locally or via **MongoDB Atlas**.  
- All required **environment variables** must be set for full functionality.  
- API endpoints can be tested using **Postman**.  

---

## 📄 License

Copyright © 2025 **Ghada Kheniene**  
All rights reserved.

Unauthorized use, reproduction, or distribution of this software is strictly prohibited.

For licensing inquiries, please contact:  
📧 [khenieneghada@gmail.com](mailto:khenieneghada@gmail.com)
