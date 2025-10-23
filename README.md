# Marketing Campaigns Project

This is a MERN stack project that displays and manages marketing campaigns.  
The project includes a **frontend (React)** and a **backend (Node.js + Express + MongoDB)**.

---

## How to Run the Project

### 1. Clone the Repository
```bash
git clone <your-repository-link>
cd project-folder

2. Run the Backend

i.Go to the backend folder:

    cd backend


ii.Install dependencies:

    npm install


iii.Create a .env file inside the backend folder and add:

    MONGO_URI=<your-mongodb-connection-string>
    PORT=3001


iv.Start the backend server:

    node server.js
    The backend will run on: http://localhost:5173/

3. Run the Frontend

i.Go to the frontend folder:

cd ../frontend


ii.Install dependencies:

    npm install


iii.In MainPage.jsx, make sure the fetch URL points to your backend:

    fetch("https://campaigns-1.onrender.com/campaigns")


iv.Start the frontend:

    npm run dev
    The frontend will run on: http://localhost:3000


4. Access the Application

Open your browser and go to: http://localhost:3000

You’ll see the list of campaigns fetched from your backend API.


5.API ENDPOINTS
| Method | Endpoint     | Description         |
| ------ | ------------ | ------------------- |
| GET    | `/campaigns` | Fetch all campaigns |
| POST   | `/campaigns` | Add a new campaign  |


6. Deployment

    Backend: Deployed on Render -> https://campaigns-1.onrender.com

    Frontend: Deploy on Vercel -> https://campaigns-theta.vercel.app/