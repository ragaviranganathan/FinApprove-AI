const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// API Endpoint
app.post('/apply-loan', (req, res) => {
  try {
    const { creditScore, income, debt, loanAmount } = req.body;

    if ([creditScore, income, debt, loanAmount].includes(undefined) || income <= 0) {
      return res.status(400).json({ error: "Invalid or missing financial data." });
    }

    const dti = debt / income;
    let riskScore = creditScore > 700 ? "Low Risk" : (creditScore >= 600 ? "Medium Risk" : "High Risk");
    let decision = "Rejected";

    if (creditScore > 700 && dti < 0.4) {
      decision = "Approved";
    } else if (creditScore >= 600 && creditScore <= 700) {
      decision = "Review";
    }

    res.json({
      decision: decision,
      dti: dti,
      riskScore: riskScore,
      message: "Loan evaluation completed successfully"
    });

  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Full Frontend HTML payload
const frontendHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>LendLogic AI - Automated Loan Underwriting System</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary-color: #0b3d91; 
      --secondary-color: #f7f9fc;
      --accent-color: #2b6cb0;
      --success-color: #38a169;
      --warning-color: #dd6b20;
      --danger-color: #e53e3e;
      --text-dark: #2d3748;
      --text-light: #718096;
      --border-color: #e2e8f0;
      --font-family: 'Inter', sans-serif;
      --transition: all 0.3s ease;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: var(--font-family); background-color: #eef2f6; color: var(--text-dark); }
    .navbar { background-color: white; padding: 1rem 5%; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); position: sticky; top: 0; z-index: 100; }
    .logo { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
    .nav-links { list-style: none; display: flex; gap: 2rem; }
    .nav-links a { text-decoration: none; color: var(--text-dark); font-weight: 600; transition: var(--transition); }
    .nav-links a:hover { color: var(--accent-color); }
    .main-container { max-width: 1000px; margin: 3rem auto; padding: 0 1rem; }
    .page-section { display: none; animation: fadeIn 0.4s ease forwards; }
    .page-section.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    .hero { text-align: center; padding: 4rem 2rem; background: white; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
    .hero h1 { font-size: 2.8rem; color: var(--primary-color); margin-bottom: 1rem; }
    .hero p { font-size: 1.2rem; color: var(--text-light); margin-bottom: 2rem; }
    .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: var(--transition); }
    .primary-btn { background-color: var(--primary-color); color: white; }
    .primary-btn:hover { background-color: var(--accent-color); transform: translateY(-2px); }
    .secondary-btn { background-color: #edf2f7; color: var(--text-dark); }
    .secondary-btn:hover { background-color: #e2e8f0; }
    .full-width { width: 100%; }
    .mt-4 { margin-top: 1rem; }
    .card { background: white; border-radius: 12px; padding: 2rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
    .form-card { max-width: 700px; margin: auto; }
    .card h2 { color: var(--primary-color); margin-bottom: 0.5rem; }
    .subtitle { color: var(--text-light); margin-bottom: 2rem; }
    .form-group { margin-bottom: 1.5rem; flex: 1; }
    .form-row { display: flex; gap: 1.5rem; }
    label { display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-dark); }
    input, select, textarea { width: 100%; padding: 0.75rem; border: 1px solid var(--border-color); border-radius: 8px; font-family: var(--font-family); font-size: 1rem; transition: var(--transition); }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent-color); box-shadow: 0 0 0 3px rgba(43, 108, 176, 0.2); }
    .loading { text-align: center; margin: 1.5rem 0; }
    .loading.hidden { display: none; }
    .spinner { border: 4px solid var(--border-color); border-top: 4px solid var(--primary-color); border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; margin: 0 auto 0.5rem auto; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .result-card { max-width: 600px; margin: auto; text-align: center; }
    .result-box { padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; color: white; font-size: 1.5rem; font-weight: bold; }
    .result-approved { background-color: var(--success-color); }
    .result-review { background-color: var(--warning-color); }
    .result-rejected { background-color: var(--danger-color); }
    .metrics { display: flex; justify-content: space-around; margin-bottom: 2rem; }
    .metric-box { background: var(--secondary-color); padding: 1.5rem; border-radius: 8px; width: 45%; }
    .metric-box h4 { color: var(--text-light); margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem; text-transform: uppercase; }
    .metric-box p { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
    .explanation-box { text-align: left; background: #ebf4ff; border-left: 4px solid var(--primary-color); padding: 1.5rem; border-radius: 4px 8px 8px 4px; }
    .explanation-box h4 { color: var(--primary-color); margin-bottom: 0.5rem; }
    .admin-card { text-align: center; }
    .placeholder-box { background: var(--secondary-color); padding: 3rem; border-radius: 8px; border: 2px dashed var(--border-color); margin-top: 1.5rem; color: var(--text-light); }
    @media (max-width: 600px) { .form-row { flex-direction: column; gap: 0; } }
  </style>
</head>
<body>

  <!-- Navigation Bar -->
  <nav class="navbar">
    <div class="logo">🏦 LendLogic AI</div>
    <ul class="nav-links">
      <li><a href="#" onclick="showPage('home-page')">Home</a></li>
      <li><a href="#" onclick="showPage('apply-page')">Apply</a></li>
      <li><a href="#" onclick="showPage('admin-page')">Admin</a></li>
    </ul>
  </nav>

  <!-- Main Container -->
  <div class="main-container">

    <!-- HOME PAGE -->
    <section id="home-page" class="page-section active">
      <div class="hero">
        <h1>Smart Loan Decisions in Seconds</h1>
        <p>Experience unbiased, explainable AI-driven loan underwriting.</p>
        <button class="btn primary-btn" onclick="showPage('apply-page')">Start Application</button>
      </div>
    </section>

    <!-- APPLY PAGE -->
    <section id="apply-page" class="page-section">
      <div class="card form-card">
        <h2>Loan Application Form</h2>
        <p class="subtitle">Please provide your financial details below.</p>
        
        <form id="loanForm">
          <div class="form-group">
            <label for="applicantName">Full Name</label>
            <input type="text" id="applicantName" required placeholder="e.g. John Doe">
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="age">Age</label>
              <input type="number" id="age" required min="18" placeholder="e.g. 35">
            </div>
            
            <div class="form-group">
              <label for="creditScore">Credit Score</label>
              <input type="number" id="creditScore" required min="300" max="850" placeholder="e.g. 720">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="monthlyIncome">Monthly Income ($)</label>
              <input type="number" id="monthlyIncome" required min="0" placeholder="e.g. 5000">
            </div>
            
            <div class="form-group">
              <label for="existingDebt">Existing Debt ($)</label>
              <input type="number" id="existingDebt" required min="0" placeholder="e.g. 1500">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="employmentStatus">Employment Status</label>
              <select id="employmentStatus" required>
                <option value="">Select status</option>
                <option value="Employed">Employed full-time</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Retired">Retired</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="loanAmount">Loan Amount ($)</label>
              <input type="number" id="loanAmount" required min="100" placeholder="e.g. 10000">
            </div>
          </div>

          <div class="form-group">
            <label for="loanPurpose">Loan Purpose</label>
            <textarea id="loanPurpose" rows="3" required placeholder="e.g. Home Renovation"></textarea>
          </div>

          <div id="loadingIndicator" class="loading hidden">
            <div class="spinner"></div>
            <p>AI is analyzing your application...</p>
          </div>

          <button type="submit" class="btn primary-btn full-width" id="submitBtn">Analyze Loan Risk</button>
        </form>
      </div>
    </section>

    <!-- RESULT PAGE -->
    <section id="result-page" class="page-section">
      <div class="card result-card">
        <h2>Decision Result</h2>
        <div class="result-box" id="decisionBox">
          <h3 id="finalDecision">APPROVED</h3>
        </div>
        
        <div class="metrics">
          <div class="metric-box">
            <h4>Risk Score</h4>
            <p id="riskScoreVal">Low Risk</p>
          </div>
          <div class="metric-box">
            <h4>DTI Ratio</h4>
            <p id="dtiVal">0.30</p>
          </div>
        </div>

        <div class="explanation-box">
          <h4>AI Explanation</h4>
          <p id="aiExplanationText">Your application was evaluated successfully.</p>
        </div>

        <button class="btn secondary-btn full-width mt-4" onclick="showPage('home-page')">Back to Home</button>
      </div>
    </section>

    <section id="admin-page" class="page-section">
      <div class="card admin-card">
        <h2>Admin Dashboard</h2>
        <p>This section is a placeholder for the administrative dashboard, showing analytics and recent applications.</p>
        <div class="placeholder-box">
          <p>No recent applications to display.</p>
        </div>
      </div>
    </section>

  </div>

  <script>
    function showPage(pageId) {
      document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
      });
      const target = document.getElementById(pageId);
      if (target) target.classList.add('active');
    }

    document.getElementById('loanForm').addEventListener('submit', async function(e) {
      e.preventDefault();

      const payload = {
        creditScore: Number(document.getElementById('creditScore').value) || 0,
        income: Number(document.getElementById('monthlyIncome').value) || 0,
        debt: Number(document.getElementById('existingDebt').value) || 0,
        loanAmount: Number(document.getElementById('loanAmount').value) || 0
      };

      const submitBtn = document.getElementById('submitBtn');
      const loadingIndicator = document.getElementById('loadingIndicator');
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Processing...';
      loadingIndicator.classList.remove('hidden');

      try {
        const response = await fetch('http://localhost:3000/apply-loan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!response.ok) {
          alert("Error: " + (result.error || 'Failed to analyze application.'));
          return;
        }

        const decisionBox = document.getElementById('decisionBox');
        const finalDecision = document.getElementById('finalDecision');
        const riskScoreVal = document.getElementById('riskScoreVal');
        const dtiVal = document.getElementById('dtiVal');
        const aiExplanationText = document.getElementById('aiExplanationText');

        decisionBox.className = "result-box result-" + result.decision.toLowerCase();
        
        if (finalDecision) finalDecision.textContent = result.decision.toUpperCase();
        if (riskScoreVal) riskScoreVal.textContent = result.riskScore || 'N/A';
        if (dtiVal) dtiVal.textContent = (result.dti || 0).toFixed(2);
        if (aiExplanationText) aiExplanationText.textContent = result.message;

        showPage('result-page');
        this.reset();
      } catch (error) {
        console.error('Submission error:', error);
        alert('Backend server not running'); 
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Analyze Loan Risk';
        loadingIndicator.classList.add('hidden');
      }
    });
  </script>
</body>
</html>
`;

// Serve the HTML directly on the root endpoint!
app.get('/', (req, res) => {
  res.send(frontendHTML);
});
