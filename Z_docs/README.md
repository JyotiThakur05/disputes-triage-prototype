# Dispute Triage Prototype

## **Project Overview**
Dispute Triage is a web-based prototype for efficiently managing banking dispute cases.  
It calculates SLA, predicts risk, identifies bottlenecks, auto-escalates, and generates auto-responses.

## **Project Summary**

Dispute Triage is an intelligent web-based platform designed to streamline banking dispute management. It enables banks and financial institutions to efficiently manage dispute cases by providing:

- **SLA Breach Predictor:** Alerts for cases approaching SLA deadlines.  
- **Escalation Engine:** Automatically escalates high-risk cases to higher authority.  
- **Bottleneck Predictor:** Identifies process delays and workflow bottlenecks.  
- **Risk Meter Gauge:** Calculates risk scores for disputes based on amount, type, and duration.  
- **Professional Auto-Response Generator:** Sends automated messages to customers with current dispute status.  
- **Role-Based Views:** Provides customized dashboards based on team roles.  
- **CSV Report Export:** Allows export of filtered or full dispute data for reporting and analysis.  

This system enhances operational efficiency, reduces response time, and ensures critical cases are handled proactively.

---

## **Features**

1. Load and filter dispute data by channel, priority, or case ID.  
2. Dynamic calculation of risk score and priority levels.  
3. Intelligent first-response suggestions.  
4. Real-time notification log simulation.  
5. Easy CSV report generation for audits or management review.  
6. User-friendly interface with KPIs (Total Cases, High Risk, Average Days Open, Top Bottleneck).  


## **Tech Stack**
- **Frontend:** HTML, CSS, JavaScript  
- **Backend:** Node.js + Express  
- **Data:** Excel/JSON (prototype)  

## **Folder Structure**
Dispute-Triage/
├── backend/ # Node.js backend
│ ├── server.js
│ ├── package.json
│ └── data/ # Excel/JSON data files
├── frontend/ # HTML/CSS/JS frontend
│ ├── index.html
│ ├── script.js
│ ├── style.css
├── documentation/ # Diagrams, PPT, screenshots
├── README.md
└── ProjectSummary.md


## **How to Run**
1. Start backend: `cd backend` → `npm install` → `node server.js`  
2. Open `index.html` in browser (or use Live Server extension)  
3. Load data, view dashboards, apply filters, and export reports.
