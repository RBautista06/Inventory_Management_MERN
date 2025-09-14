
> Takehome Exam - Installation & Setup Instructions
> Note: `node_modules` and other package directories are **not included**.

---------- 1. Prerequisites
Before starting, ensure you have the following installed on your machine:
- Node.js (with npm)
- MongoDB or MongoDB Compass
- Internet connection to download dependencies

---------- 2. Project Structure
Your exam submission contains:

- `server/` - Node.js backend
- `client/` - React frontend
- `database/` - JSON files exported from MongoDB
- `screenshots/` - Screenshots of your working application


---------- 3. Setup database
1. Open **MongoDB Compass** (or your preferred MongoDB GUI).
2. Create a new database named `my_exam_db` (or any name you prefer).
3. Import the JSON collections located in the `database/` folder:

## this is the mongo uri and port im using

PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/my_exam_db

- `my_exam_db.inventories.json`
- `my_exam_db.sales.json`
- `my_exam_db.users.json`

**Steps to import in MongoDB Compass:**
1. Select your database → Click `Add Collection` (if the collection doesn't exist)
2. Click the collection → Click `Import Data`
3. Choose `JSON` → Select the corresponding `.json` file
4. Check `Array` if prompted (since the files are arrays of objects)
5. Repeat for all JSON files.


---------- 4. Installing Dependencies

Installing packages in Server Side
1. navigate to "code/server" folder the "npm install"
2. after the installation "npm run dev"

Installing packages in Client Side
1. navigate to "code/client" folder the "npm install"
2. after the installation "npm run dev"

