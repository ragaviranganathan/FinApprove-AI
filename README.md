# AI Loan Underwriting System

A full-stack web application that automates loan approval decisions with explainable reasoning using Google Gemini AI.

## Project Features
- **Frontend Dashboard:** Built with HTML, CSS, and JS. Responsive, modern banking layout.
- **Backend API:** Node.js + Express handling logic for loan application risk factors.
- **Explainable AI:** Integration with Gemini API to offer a natural language explanation of why an application was approved/rejected based on income, debt, and credit score.
- **Bias Reduction:** Application deliberately omits location, race, gender, and religion attributes to prevent AI biases.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Setup Instructions

1. **Install Dependencies**
   Navigate to the project root and run:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Open the `.env` file in the root directory and replace `YOUR_GEMINI_API_KEY` with your actual Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   PORT=3000
   ```

3. **Start the Application**
   Run the backend server using the following command:
   ```bash
   npm start
   ```

4. **View the Project**
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

## Folder Structure
- `frontend/` - Contains the HTML, CSS, and JS files for the UI.
- `backend/` - Contains Node.js backend logic, API routes, and Gemini integration setup.
