# EduManage Pro - Enterprise Student Management System

EduManage Pro is a responsive and modern web application built to streamline academic operations. It helps educational institutions manage student records, track daily attendance, send instant notifications to parents, collect fee payments via integrated UPI QR codes, and generate official digital receipts.

## 🚀 Features

- **Role-Based Login System:**
  - **Admin Access:** Full authority to add, edit, or delete students, update fees, and customize the UPI payment gateway.
  - **Teacher Access:** Direct quick access sorted by course with restricted access (read-only directory, mark daily attendance, and send alerts).
- **Multilingual Support:** Dynamic language switching between Marathi and English.
- **Interactive Dashboard Analytics:** Visual representation of student counts, average attendance ratio, and financial trends using **Chart.js**.
- **Student Directory:** Comprehensive student cards displaying Grades (based on marks), Total Fees, Paid Fees, Dues, and direct WhatsApp/Phone call links.
- **Automated Grade & SMS Alerts Simulator:** Calculates grades (A+, A, B, etc.) instantly and simulates sending SMS reports to parents.
- **UPI Fee Collection:** Dynamically generates custom UPI QR codes (via college gateway configuration) based on the student's pending dues.
- **Printable Receipts:** Clean CSS print template to save or print official computer-generated fee receipts.
- **Data Persistence:** Uses browser **LocalStorage** to store student lists and transaction logs.

## 🛠️ Tech Stack Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Styling Framework:** Tailwind CSS (via CDN)
- **Icons:** FontAwesome v6.4
- **Data Visualization:** Chart.js
- **Storage:** LocalStorage (Browser Database)

## 📁 Project Structure

├── index.html       # Primary layout and structures of modals/containers
├── style.css        # Custom styles, styling variables, and Print Media Queries
├── script.js       # Core application logic, translation dictionary, and state management
└── README.md        # Project documentation