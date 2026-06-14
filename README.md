# AdTrack Workspace 📊

A minimalist Full-Stack (MERN) application designed to manage, monitor, and centralize advertising acquisition workflows.

This project demonstrates the ability to bridge the gap between **performance-oriented digital marketing** (tracking Meta, TikTok, and Google Ads campaigns) and **software engineering** (building internal tools, workflow automation, and API integration).

## 🚀 Tech Stack
* **Frontend:** React.js (Corporate UI/UX & Dynamic Dashboarding)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)

## ✨ Key Features
* **Full CRUD Operations:** Create, read, update (deployment status), and delete advertising campaigns seamlessly.
* **Real-Time Analytics Dashboard:** Dynamic calculation and display of core KPIs (global volume, active workflows, channel distribution) without page reloads.
* **RESTful API Architecture:** Clean separation of concerns between the client interface and server logic.

---

## 🛠️ How to run this project locally

### 1. Prerequisites
Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/)
* [MongoDB Community Server](https://www.mongodb.com/try/download/community) (Running in the background on the default port `27017`)

### 2. Installation
Clone the repository to your local machine:
```bash
git clone [https://github.com/zahira654/adtrack.git](https://github.com/zahira654/adtrack.git)

###3. Running the Backend (Server & Database)

Open a terminal, navigate to the backend directory, and run the following commands:

cd backend
npm install
node server.js

The server will start on http://localhost:5000 and automatically connect to your local MongoDB instance.

###4. Running the Frontend (React Interface)
Open a second terminal, navigate to the frontend directory, and run:

cd frontend
npm install
npm run dev

Click on the generated local link (usually http://localhost:5173) to view the application in your browser.