# How to Deploy This React App on XAMPP

This application is built using React and Vite. It is currently a Single-Page Application (SPA) utilizing `localStorage` for data saving. To make it work in your local XAMPP environment, follow these simple steps:

### 1. Build the Application
Since this is a React app, it must be compiled into static HTML, JavaScript, and CSS files before it can be served via Apache inside XAMPP.

1. Open your terminal in this project's folder.
2. Run the build command:
   ```bash
   npm run build
   ```
3. Once the command finishes, you will see a new folder named `dist` generated in the project root. This `dist` folder contains your compiled, production-ready application.

### 2. Move to XAMPP's `htdocs`
1. Open your XAMPP installation folder (usually `C:\xampp`).
2. Go into the `htdocs` directory (`C:\xampp\htdocs`).
3. Create a folder for your project (e.g., `dairy-farm`).
4. **Copy everything inside the `dist` folder** and paste it into `C:\xampp\htdocs\dairy-farm`.

### 3. Start Apache & MySQL
1. Open the XAMPP Control Panel.
2. Start the **Apache** and **MySQL** modules.

### 4. Access the App
Open your web browser and go to:
http://localhost/dairy-farm/

*(Make sure you enter whatever folder name you chose in step 2.3).*

---

### Database Notes
I have provided the structured schema file for your database in `database/dairy_farm.sql`. 
1. Open `http://localhost/phpmyadmin`
2. Create a new database called `dairy_farm`
3. Click "Import" and upload the `dairy_farm.sql` file.

**Note:** The current version of this application uses local browser storage for simplicity on this preview platform. To integrate with the XAMPP MySQL database, you will need to build standard PHP API scripts (like `login.php`, `get_animals.php`, etc.) inside that folder to fetch data, and then connect them using standard AJAX or `fetch()` calls in the React frontend.
