# college-election-app/README.md

# College Election Web Application

This project is a College Election Web Application that allows students to register, vote, and provides an admin panel for managing the election process.

## Features

- **Student Registration**: Students can register using their College ID and Date of Birth.
- **Voting**: Students can cast their votes for candidates.
- **Admin Panel**: Admins can manage candidates, view registered students, and announce election results.

## Project Structure

```
college-election-app
├── frontend
│   ├── src
│   │   ├── css
│   │   │   ├── style.css
│   │   │   └── admin.css
│   │   ├── js
│   │   │   ├── main.js
│   │   │   ├── auth.js
│   │   │   └── admin.js
│   │   └── index.html
├── backend
│   ├── src
│   │   ├── controllers
│   │   │   ├── authController.js
│   │   │   ├── voteController.js
│   │   │   └── adminController.js
│   │   ├── models
│   │   │   ├── User.js
│   │   │   ├── Candidate.js
│   │   │   └── Vote.js
│   │   ├── routes
│   │   │   ├── auth.js
│   │   │   ├── vote.js
│   │   │   └── admin.js
│   │   ├── middleware
│   │   │   └── auth.js
│   │   ├── config
│   │   │   └── db.js
│   │   └── app.js
│   ├── package.json
│   └── .env
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```

3. Set up your MongoDB Atlas database and update the `.env` file with your connection string.

4. Start the backend server:
   ```
   npm start
   ```

5. Navigate to the frontend directory and open `index.html` in your browser.

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js, MongoDB Atlas

## License

This project is licensed under the MIT License.