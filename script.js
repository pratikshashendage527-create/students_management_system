// १. मराठी-इंग्रजी भाषांतर कीज् (Translation Dictionary)
const dictionary = {
    mr: {
        "nav-dashboard": "डॅशबोर्ड (Overview)",
        "nav-students": "विद्यार्थी व्यवस्थापन",
        "nav-attendance": "हजेरी ट्रॅकर (Attendance)",
        "nav-fees": "फी आणि आर्थिक व्यवहार",
        "view-title": "मुख्य डॅशबोर्ड",
        "view-subtitle": "संस्थेचे थेट विश्लेषण पहा",
        "stat-total-students-label": "एकूण विद्यार्थी",
        "stat-attendance-label": "आजची हजेरी (Avg)",
        "stat-total-fees-label": "एकूण जमा फी",
        "stat-pending-fees-label": "प्रलंबित फी (Dues)",
        "chart-collection-title": "आर्थिक संकलन ट्रेंड (Monthly Collection)",
        "chart-ratio-title": "हजेरीचे वर्गीकरण (Attendance Ratio)",
        "search-placeholder": "नाव किंवा रोल नंबर शोधा...",
        "btn-add-student": "नवीन विद्यार्थी नोंदणी",
        "th-photo": "फोटो",
        "th-roll": "Roll No",
        "th-name": "पूर्ण नाव",
        "th-course": "कोर्स",
        "th-phone": "मोबाईल नंबर",
        "th-marks": "गुण",
        "th-grade": "ग्रेड",
        "th-qr": "UPI पेमेंट QR",
        "th-paid": "फी भरली (₹)",
        "th-due": "थकीत फी (₹)",
        "th-action": "कृती",
        "attendance-table-title": "आजची दैनंदिन हजेरी भरा",
        "th-attendance-action": "हजेरी मार्क करा",
        "th-sms-action": "पालकांना मेसेज पाठवा",
        "fee-form-title": "ऑनलाईन फी पावती संकलित करा",
        "label-select-student": "विद्यार्थी निवडा",
        "label-pay-amount": "भरलेली रक्कम (₹)",
        "btn-collect-payment": "पावती जनरेट करा",
        "recent-tx-title": "अलीकडील व्यवहार (Recent Transactions)",
        "modal-add-title": "नवीन विद्यार्थी नोंदणी फॉर्म",
        "modal-edit-title": "विद्यार्थी माहिती अपडेट करा",
        "label-roll": "Roll Number",
        "label-name": "विद्यार्थ्याचे पूर्ण नाव",
        "label-course": "कोर्स",
        "label-fees": "एकूण कोर्स फी (₹)",
        "label-phone": "पालकांचा मोबाईल नंबर",
        "label-marks": "प्राप्त गुण (Marks - 0 ते 100)",
        "label-photo": "विद्यार्थ्याचा फोटो",
        "btn-cancel": "रद्द करा",
        "btn-save": "नोंदणी करा",
        "btn-update": "माहिती बदला",
        "qr-modal-title": "UPI स्कॅन करून फी भरा",
        "btn-close": "बंद करा",
        "login-title": "खात्यामध्ये लॉगिन करा",
        "login-subtitle": "EduManage Pro मध्ये आपले स्वागत आहे",
        "label-username": "वापरकर्ता नाव (Username)",
        "label-password": "पासवर्ड (Password)",
        "btn-login": "लॉगिन करा",
        "btn-logout": "लॉगआउट करा",
        "receipt-main-title": "अधिकृत फी पावती",
        "receipt-no": "पावती क्रमांक:",
        "receipt-date": "दिनांक & वेळ:",
        "receipt-amt-paid": "भरलेली एकूण रक्कम:",
        "receipt-remaining-dues": "शिल्लक थकीत फी:",
        "receipt-btn-print": "प्रिंट काढा / PDF सेव्ह करा",
        // नवीन कीज् (Direct entry strings)
        "or-divider": "किंवा (OR)",
        "teacher-direct-entry-title": "शिक्षक थेट प्रवेश",
        "btn-enter": "प्रवेश करा"
    },
    en: {
        "nav-dashboard": "Dashboard (Overview)",
        "nav-students": "Student Directory",
        "nav-attendance": "Attendance Tracker",
        "nav-fees": "Fees Management",
        "view-title": "Main Dashboard",
        "view-subtitle": "View Institutional Analytics",
        "stat-total-students-label": "Total Students",
        "stat-attendance-label": "Today's Attendance (Avg)",
        "stat-total-fees-label": "Total Fees Collected",
        "stat-pending-fees-label": "Pending Fees (Dues)",
        "chart-collection-title": "Financial Collection Trend (Monthly)",
        "chart-ratio-title": "Attendance Classification (Ratio)",
        "search-placeholder": "Search name or roll number...",
        "btn-add-student": "Register Student",
        "th-photo": "Photo",
        "th-roll": "Roll No",
        "th-name": "Full Name",
        "th-course": "Course",
        "th-phone": "Mobile No",
        "th-marks": "Marks",
        "th-grade": "Grade",
        "th-qr": "UPI Pay QR",
        "th-paid": "Fees Paid (₹)",
        "th-due": "Dues (₹)",
        "th-action": "Action",
        "attendance-table-title": "Mark Today's Attendance",
        "th-attendance-action": "Mark Attendance",
        "th-sms-action": "Send Parent Alert",
        "fee-form-title": "Collect Fee Payment",
        "label-select-student": "Select Student",
        "label-pay-amount": "Amount Paid (₹)",
        "btn-collect-payment": "Generate Receipt",
        "recent-tx-title": "Recent Transactions",
        "modal-add-title": "Student Registration Form",
        "modal-edit-title": "Update Student Details",
        "label-roll": "Roll Number",
        "label-name": "Student's Full Name",
        "label-course": "Course",
        "label-fees": "Total Course Fees (₹)",
        "label-phone": "Parent's Mobile Number",
        "label-marks": "Marks Obtained (0 to 100)",
        "label-photo": "Student Photo",
        "btn-cancel": "Cancel",
        "btn-save": "Register",
        "btn-update": "Update Info",
        "qr-modal-title": "Scan QR to Pay Fees",
        "btn-close": "Close",
        "login-title": "Account Login",
        "login-subtitle": "Welcome to EduManage Pro",
        "label-username": "Username",
        "label-password": "Password",
        "btn-login": "Login",
        "btn-logout": "Logout",
        "receipt-main-title": "Official Fee Receipt",
        "receipt-no": "Receipt Number:",
        "receipt-date": "Date & Time:",
        "receipt-amt-paid": "Amount Paid:",
        "receipt-remaining-dues": "Remaining Due:",
        "receipt-btn-print": "Print / Save PDF",
        // Direct Entry Strings
        "or-divider": "OR",
        "teacher-direct-entry-title": "Teachers Direct Entry",
        "btn-enter": "Enter"
    }
};

const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23cbd5e1'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";

// १२ विद्यार्थ्यांची डीफॉल्ट यादी
const defaultStudentsList = [
    { id: 1, name: "अमित पाटील", rollNo: "101", course: "BCA", totalFees: 30000, paidFees: 18000, presentToday: true, photo: defaultAvatar, marks: 85, phone: "9876543210" },
    { id: 2, name: "नेहा कुलकर्णी", rollNo: "102", course: "B.Sc CS", totalFees: 25000, paidFees: 25000, presentToday: false, photo: defaultAvatar, marks: 95, phone: "9123456780" },
    { id: 3, name: "राहुल शिंदे", rollNo: "103", course: "B.Tech", totalFees: 50000, paidFees: 15000, presentToday: true, photo: defaultAvatar, marks: 45, phone: "9561234789" },
    { id: 4, name: "विकास शिंदे", rollNo: "104", course: "Diploma", totalFees: 20000, paidFees: 10000, presentToday: true, photo: defaultAvatar, marks: 78, phone: "9421567890" },
    { id: 5, name: "सुमित देशमुख", rollNo: "105", course: "BCA", totalFees: 30000, paidFees: 12000, presentToday: false, photo: defaultAvatar, marks: 62, phone: "9850123456" },
    { id: 6, name: "पूजा सावंत", rollNo: "106", course: "BCA", totalFees: 30000, paidFees: 30000, presentToday: true, photo: defaultAvatar, marks: 92, phone: "9960234567" },
    { id: 7, name: "किरण गाढवे", rollNo: "107", course: "B.Sc CS", totalFees: 25000, paidFees: 15000, presentToday: true, photo: defaultAvatar, marks: 74, phone: "9011234567" },
    { id: 8, name: "अभिषेक भोसले", rollNo: "108", course: "B.Tech", totalFees: 50000, paidFees: 40000, presentToday: true, photo: defaultAvatar, marks: 81, phone: "9422345678" },
    { id: 9, name: "तेजस मोरे", rollNo: "109", course: "B.Tech", totalFees: 50000, paidFees: 20000, presentToday: false, photo: defaultAvatar, marks: 58, phone: "9822456789" },
    { id: 10, name: "स्नेहल चव्हाण", rollNo: "110", course: "MCA", totalFees: 35000, paidFees: 20000, presentToday: true, photo: defaultAvatar, marks: 88, phone: "9552123456" },
    { id: 11, name: "रोहित माने", rollNo: "111", course: "MCA", totalFees: 35000, paidFees: 35000, presentToday: true, photo: defaultAvatar, marks: 67, phone: "9766123456" },
    { id: 12, name: "मयूर आवटे", rollNo: "112", course: "Diploma", totalFees: 20000, paidFees: 5000, presentToday: false, photo: defaultAvatar, marks: 52, phone: "9921567890" }
];

let savedStudentsData = JSON.parse(localStorage.getItem('corp_students'));
if (!savedStudentsData || savedStudentsData.length < 8) {
    savedStudentsData = defaultStudentsList;
    localStorage.setItem('corp_students', JSON.stringify(defaultStudentsList));
}

let appState = {
    students: savedStudentsData,
    transactions: JSON.parse(localStorage.getItem('corp_tx')) || [
        { id: "REC-410294", name: "अमित पाटील", rollNo: "101", course: "BCA", amount: 18000, date: "2026-06-20, 11:30 AM", remainingDue: 12000 },
        { id: "REC-930218", name: "नेहा कुलकर्णी", rollNo: "102", course: "B.Sc CS", amount: 25000, date: "2026-06-19, 02:15 PM", remainingDue: 0 },
        { id: "REC-561289", name: "विकास शिंदे", rollNo: "104", course: "Diploma", amount: 10000, date: "2026-06-18, 10:05 AM", remainingDue: 10000 }
    ],
    currentRole: 'admin',
    currentCourse: 'all', 
    currentView: 'dashboard',
    currentLang: 'mr',
    upiId: localStorage.getItem('college_upi') || 'edu.pay@upi'
};

let collectionChart, ratioChart;

// ३. गुण आणि ग्रेड कॅल्क्युलेशन
function getGrade(marks) {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";
    return "F";
}

function getGradeBadgeClass(grade) {
    switch (grade) {
        case "A+": return "badge-grade-aplus";
        case "A": return "badge-grade-a";
        case "B": return "badge-grade-b";
        case "C": return "badge-grade-c";
        case "D": return "badge-grade-d";
        default: return "badge-grade-f";
    }
}

// ४. डेटा दुरुस्ती यंत्रणा (Data Healer)
function healLegacyData() {
    let updated = false;
    appState.transactions.forEach(tx => {
        if (!tx.id) {
            tx.id = "REC-" + Math.floor(100000 + Math.random() * 900000);
            updated = true;
        }
        if (!tx.rollNo || !tx.course) {
            const s = appState.students.find(stud => stud.name === tx.name);
            if (s) {
                tx.rollNo = s.rollNo;
                tx.course = s.course;
                if (tx.remainingDue === undefined) {
                    tx.remainingDue = s.totalFees - s.paidFees;
                }
                updated = true;
            } else {
                tx.rollNo = "N/A";
                tx.course = "General";
                tx.remainingDue = 0;
                updated = true;
            }
        }
        if (!tx.date || tx.date === "आजच" || tx.date === "काल" || tx.date === "परवा" || tx.date === "नुकतेच") {
            const dateOpts = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' };
            tx.date = new Date().toLocaleString('en-IN', dateOpts);
            updated = true;
        }
    });
    if (updated) {
        localStorage.setItem('corp_tx', JSON.stringify(appState.transactions));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    healLegacyData();

    const session = JSON.parse(localStorage.getItem('corp_session'));
    if (session) {
        loginSuccess(session.username, session.role, session.course || "all");
    } else {
        showLoginScreen();
    }
    
    document.getElementById('upiIdSetting').value = appState.upiId;
    changeLanguage(appState.currentLang);
    renderAll();
    initCharts();
});

// ५. लॉगिन सिस्टीम (फक्त अ‍ॅडमिन लॉगिन सुरक्षित - admin / admin123)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('loginUsername').value.trim().toLowerCase();
    const pass = document.getElementById('loginPassword').value.trim();
    const errorEl = document.getElementById('loginErrorMsg');

    if (user === "admin" && pass === "admin123") {
        loginSuccess("Admin User", "admin", "all");
    } else {
        errorEl.innerText = appState.currentLang === 'mr' ? "चुकीचा युझरनेम किंवा पासवर्ड!" : "Invalid username or password!";
        errorEl.classList.remove('hidden');
    }
});

// ६. नवीन जोडलेला: शिक्षकांसाठी पासवर्डशिवाय थेट प्रवेश फंक्शन
function enterAsTeacher() {
    const course = document.getElementById('teacherDirectCourse').value;
    loginSuccess(`${course} Teacher`, "teacher", course);
}

function loginSuccess(username, role, course) {
    appState.currentRole = role;
    appState.currentCourse = course; 
    localStorage.setItem('corp_session', JSON.stringify({ username, role, course }));

    document.getElementById('sessionUsername').innerText = username;
    document.getElementById('sessionRole').innerText = role.toUpperCase();

    document.getElementById('loginContainer').classList.add('hidden');
    document.getElementById('appContainer').classList.remove('hidden');

    applyRolePermissions(role);
    renderAll();
    updateCharts();
}

function applyRolePermissions(role) {
    if (role === 'teacher') {
        document.getElementById('addStudentBtn').classList.add('hidden'); 
        document.getElementById('nav-fees').classList.add('hidden'); 
        
        document.getElementById('nav-dashboard').classList.remove('hidden');
        document.getElementById('nav-students').classList.remove('hidden');
        switchView('dashboard');
    } else {
        document.getElementById('addStudentBtn').classList.remove('hidden');
        document.getElementById('nav-fees').classList.remove('hidden');
        document.getElementById('nav-dashboard').classList.remove('hidden');
        document.getElementById('nav-students').classList.remove('hidden');
        switchView('dashboard');
    }
}

function showLoginScreen() {
    document.getElementById('loginContainer').classList.remove('hidden');
    document.getElementById('appContainer').classList.add('hidden');
    if (document.getElementById('loginErrorMsg')) {
        document.getElementById('loginErrorMsg').classList.add('hidden');
    }
    document.getElementById('loginForm').reset();
}

function logout() {
    localStorage.removeItem('corp_session');
    showLoginScreen();
}

// ७. UPI गेटवे बदलणे
function updateUpiId() {
    const val = document.getElementById('upiIdSetting').value.trim();
    if (val !== "") {
        appState.upiId = val;
        localStorage.setItem('college_upi', val);
        alert(`UPI VPA यशस्वीरित्या सेव्ह झाला: '${val}'`);
        renderAll();
    }
}

// ८. भाषा बदलणे
function changeLanguage(lang) {
    appState.currentLang = lang;
    document.getElementById('langSelect').value = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dictionary[lang][key]) {
            el.innerText = dictionary[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dictionary[lang][key]) {
            el.setAttribute('placeholder', dictionary[lang][key]);
        }
    });

    const titles = { 
        dashboard: dictionary[lang]["view-title"], 
        students: dictionary[lang]["nav-students"], 
        attendance: dictionary[lang]["nav-attendance"], 
        fees: dictionary[lang]["nav-fees"] 
    };
    
    let courseNameSuffix = appState.currentCourse !== 'all' ? ` (${appState.currentCourse})` : '';
    document.getElementById('view-title').innerText = titles[appState.currentView] + courseNameSuffix;
}

// ९. संपूर्ण डेटा रेंडरिंग
function renderAll() {
    let filteredStudents = appState.students;
    if (appState.currentRole === 'teacher' && appState.currentCourse !== 'all') {
        filteredStudents = appState.students.filter(s => s.course === appState.currentCourse);
    }

    let totalStud = filteredStudents.length;
    let totalPaid = filteredStudents.reduce((sum, s) => sum + Number(s.paidFees), 0);
    let totalOverall = filteredStudents.reduce((sum, s) => sum + Number(s.totalFees), 0);
    let pending = totalOverall - totalPaid;

    document.getElementById('stat-total-students').innerText = totalStud;
    document.getElementById('stat-total-fees').innerText = `₹${totalPaid.toLocaleString()}`;
    document.getElementById('stat-pending-fees').innerText = `₹${pending.toLocaleString()}`;

    const tbody = document.getElementById('studentTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        filteredStudents.forEach((s, idx) => {
            let globalIdx = appState.students.findIndex(original => original.id === s.id);
            if (globalIdx === -1) globalIdx = idx;

            let due = s.totalFees - s.paidFees;
            let upiLink = `upi://pay?pa=${appState.upiId}&pn=EduManage%20Institute&am=${due}&cu=INR&tn=Roll-${s.rollNo}-Fees`;
            let qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiLink)}`;
            
            let grade = getGrade(s.marks || 0);
            let badgeClass = getGradeBadgeClass(grade);

            let actionButtons = appState.currentRole === 'admin' ? `
                <button onclick="editStudent(${globalIdx})" class="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-xl transition duration-150"><i class="fa-regular fa-pen-to-square"></i></button>
                <button onclick="deleteStudent(${globalIdx})" class="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-xl transition duration-150"><i class="fa-regular fa-trash-can"></i></button>
            ` : `<span class="text-xs text-gray-400 font-semibold italic">No Rights</span>`;

            tbody.innerHTML += `
                <tr class="hover:bg-slate-50 transition duration-150">
                    <td class="p-4 pl-6">
                        <img src="${s.photo || defaultAvatar}" class="student-avatar" alt="Photo">
                    </td>
                    <td class="p-4 font-bold text-slate-800">${s.rollNo}</td>
                    <td class="p-4 font-semibold text-slate-700">${s.name}</td>
                    <td class="p-4"><span class="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1.5 rounded-lg font-bold border border-indigo-100/50">${s.course}</span></td>
                    <td class="p-4">
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-slate-600">${s.phone || 'N/A'}</span>
                            ${s.phone ? `
                                <a href="tel:${s.phone}" class="text-indigo-500 hover:text-indigo-700"><i class="fa-solid fa-phone text-xs"></i></a>
                                <a href="https://wa.me/91${s.phone}" target="_blank" class="text-emerald-500 hover:text-emerald-700"><i class="fa-brands fa-whatsapp text-xs"></i></a>
                            ` : ''}
                        </div>
                    </td>
                    <td class="p-4 font-bold text-slate-700">${s.marks || 0} / 100</td>
                    <td class="p-4">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold border ${badgeClass}">${grade}</span>
                    </td>
                    <td class="p-4">
                        ${due > 0 ? `
                            <img src="${qrUrl}" class="qr-thumbnail" onclick="showQrModal('${qrUrl}', '${s.name}', '${s.rollNo}', ${due})" alt="QR">
                        ` : `
                            <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100"><i class="fa-solid fa-circle-check"></i> Paid</span>
                        `}
                    </td>
                    <td class="p-4 text-emerald-600 font-bold">₹${s.paidFees.toLocaleString()}</td>
                    <td class="p-4 text-red-500 font-bold">₹${due.toLocaleString()}</td>
                    <td class="p-4 pr-6 text-right space-x-1">${actionButtons}</td>
                </tr>
            `;
        });
    }

    const attTbody = document.getElementById('attendanceTableBody');
    if (attTbody) {
        attTbody.innerHTML = '';
        filteredStudents.forEach((s, idx) => {
            let globalIdx = appState.students.findIndex(original => original.id === s.id);
            if (globalIdx === -1) globalIdx = idx;

            let isPresent = s.presentToday;
            
            let smsButton = '';
            if (!isPresent) {
                smsButton = `
                    <button onclick="sendParentAlert(${globalIdx}, 'absent')" class="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold px-3 py-1.5 rounded-xl transition">
                        <i class="fa-solid fa-bell mr-1"></i> Absent Alert
                    </button>
                `;
            } else {
                smsButton = `
                    <button onclick="sendParentAlert(${globalIdx}, 'progress')" class="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 text-xs font-bold px-3 py-1.5 rounded-xl transition">
                        <i class="fa-solid fa-paper-plane mr-1"></i> Marks Report
                    </button>
                `;
            }

            attTbody.innerHTML += `
                <tr class="hover:bg-slate-50 transition">
                    <td class="p-4 pl-6 font-bold text-gray-700">${s.rollNo}</td>
                    <td class="p-4 font-semibold text-gray-700">${s.name}</td>
                    <td class="p-4"><span class="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-bold">${s.course}</span></td>
                    <td class="p-4 text-center">
                        <button onclick="toggleAttendance(${globalIdx})" class="px-4 py-1.5 rounded-full text-xs font-bold transition duration-200 ${isPresent ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}">
                            ${isPresent ? 'हजर (Present)' : 'गैरहजर (Absent)'}
                        </button>
                    </td>
                    <td class="p-4 text-center">${smsButton}</td>
                </tr>
            `;
        });
    }

    const feeSelect = document.getElementById('feeStudentSelect');
    if (feeSelect) {
        feeSelect.innerHTML = `<option value="">विद्यार्थी निवडा</option>`;
        filteredStudents.forEach((s) => {
            let globalIdx = appState.students.findIndex(original => original.id === s.id);
            feeSelect.innerHTML += `<option value="${globalIdx}">${s.name} (Roll: ${s.rollNo})</option>`;
        });
    }

    const txList = document.getElementById('transactionList');
    if (txList) {
        txList.innerHTML = '';
        let filteredTx = appState.transactions;
        if (appState.currentRole === 'teacher' && appState.currentCourse !== 'all') {
            filteredTx = appState.transactions.filter(t => t.course === appState.currentCourse);
        }
        filteredTx.slice(0, 5).forEach(tx => {
            txList.innerHTML += `
                <div class="flex justify-between items-center bg-slate-50 p-3.5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center text-sm shadow-sm"><i class="fa-solid fa-arrow-down-long"></i></div>
                        <div>
                            <p class="text-sm font-bold text-slate-700">${tx.name}</p>
                            <p class="text-[10px] text-gray-400 font-semibold">${tx.date}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="text-sm font-bold text-emerald-600">+ ₹${tx.amount.toLocaleString()}</span>
                        <button onclick="viewReceiptFromTx('${tx.id || ''}')" class="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 p-2 rounded-lg text-xs font-bold transition duration-150" title="पावती प्रिंट करा">
                            <i class="fa-solid fa-file-invoice"></i>
                        </button>
                    </div>
                </div>
            `;
        });
    }

    localStorage.setItem('corp_students', JSON.stringify(appState.students));
    localStorage.setItem('corp_tx', JSON.stringify(appState.transactions));
}

// १०. पालकांना SMS अलर्ट पाठवणे
function sendParentAlert(idx, type) {
    const s = appState.students[idx];
    if (!s.phone) {
        alert("या विद्यार्थ्याचा मोबाईल नंबर सिस्टीममध्ये उपलब्ध नाही.");
        return;
    }

    let msg = "";
    if (type === 'absent') {
        msg = `Dear Parent, Roll ${s.rollNo} ${s.name} is ABSENT today without prior notice. Please contact class teacher. - EduManage`;
    } else if (type === 'progress') {
        let grade = getGrade(s.marks || 0);
        msg = `Dear Parent, your ward Roll ${s.rollNo} ${s.name} obtained ${s.marks}/100 (Grade ${grade}) in ${s.course}. Keep it up! - EduManage`;
    }

    alert(`[📞 SMS Gateway Simulator]\n\nमेसेज पाठवला: +91 ${s.phone}\nमजकूर: "${msg}"\n\nस्थिती: यशस्वीरित्या पाठवला गेला! ✔️`);
}

// ११. सेक्शन्स बदलणे
function switchView(viewName) {
    appState.currentView = viewName;
    
    document.getElementById('view-dashboard-section').classList.add('hidden');
    document.getElementById('view-students-section').classList.add('hidden');
    document.getElementById('view-attendance-section').classList.add('hidden');
    document.getElementById('view-fees-section').classList.add('hidden');

    document.getElementById(`view-${viewName}-section`).classList.remove('hidden');

    const navIds = ['dashboard', 'students', 'attendance', 'fees'];
    navIds.forEach(id => {
        const el = document.getElementById(`nav-${id}`);
        if (el) {
            if (id === viewName) {
                el.className = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 nav-active";
            } else {
                el.className = "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200";
            }
        }
    });

    changeLanguage(appState.currentLang);
}

// १२. मॉडेल हँडलिँग (Add & Edit)
function toggleModal(show) {
    const modal = document.getElementById('studentModal');
    if (modal) {
        if (show) modal.classList.remove('hidden');
        else modal.classList.add('hidden');
    }
}

function openAddModal() {
    document.getElementById('editIndex').value = "";
    document.getElementById('addStudentForm').reset();
    
    document.getElementById('modalTitle').setAttribute('data-i18n', 'modal-add-title');
    document.getElementById('submitBtn').setAttribute('data-i18n', 'btn-save');
    
    changeLanguage(appState.currentLang);
    toggleModal(true);
}

function editStudent(idx) {
    const student = appState.students[idx];
    document.getElementById('editIndex').value = idx;
    document.getElementById('mRoll').value = student.rollNo;
    document.getElementById('mName').value = student.name;
    document.getElementById('mCourse').value = student.course;
    document.getElementById('mTotalFees').value = student.totalFees;
    document.getElementById('mPhone').value = student.phone || "";
    document.getElementById('mMarks').value = student.marks || 0;

    document.getElementById('modalTitle').setAttribute('data-i18n', 'modal-edit-title');
    document.getElementById('submitBtn').setAttribute('data-i18n', 'btn-update');

    changeLanguage(appState.currentLang);
    toggleModal(true);
}

// फॉर्म सबमिट
document.getElementById('addStudentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idxVal = document.getElementById('editIndex').value;
    const roll = document.getElementById('mRoll').value.trim();
    const name = document.getElementById('mName').value.trim();
    const course = document.getElementById('mCourse').value;
    const fee = Number(document.getElementById('mTotalFees').value);
    const phone = document.getElementById('mPhone').value.trim();
    const marks = Number(document.getElementById('mMarks').value);
    const photoInput = document.getElementById('mPhoto');

    const saveStudent = (base64Photo) => {
        if (idxVal === "") {
            const rollExists = appState.students.some(s => s.rollNo === roll);
            if (rollExists) {
                alert('हा Roll Number आधीच वापरला गेला आहे.');
                return;
            }
            appState.students.push({
                id: Date.now(),
                name: name,
                rollNo: roll,
                course: course,
                totalFees: fee,
                paidFees: 0,
                presentToday: true,
                photo: base64Photo || defaultAvatar,
                marks: marks,
                phone: phone
            });
        } else {
            const idx = parseInt(idxVal);
            appState.students[idx].rollNo = roll;
            appState.students[idx].name = name;
            appState.students[idx].course = course;
            appState.students[idx].totalFees = fee;
            appState.students[idx].marks = marks;
            appState.students[idx].phone = phone;
            if (base64Photo) {
                appState.students[idx].photo = base64Photo;
            }
        }
        renderAll();
        toggleModal(false);
        updateCharts();
    };

    if (photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(event) {
            saveStudent(event.target.result);
        };
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        const oldPhoto = idxVal !== "" ? appState.students[parseInt(idxVal)].photo : defaultAvatar;
        saveStudent(oldPhoto);
    }
});

// १३. हजेरी बदलणे
function toggleAttendance(idx) {
    appState.students[idx].presentToday = !appState.students[idx].presentToday;
    renderAll();
    updateCharts();
}

// १४. युपीआय कस्टमाइज्ड स्कॅनर
function toggleQrModal(show) {
    const modal = document.getElementById('qrModal');
    if (modal) {
        if (show) modal.classList.remove('hidden');
        else modal.classList.add('hidden');
    }
}

function showQrModal(url, name, rollNo, dueAmount) {
    document.getElementById('modalQrImg').src = url;
    document.getElementById('qrStudentDetails').innerText = `${name} (Roll: ${rollNo})`;
    document.getElementById('qrFeeAmount').innerText = `₹${dueAmount.toLocaleString()}`;
    toggleQrModal(true);
}

// १५. पावती मॉडेल नियंत्रण (Receipt Modal)
function toggleReceiptModal(show) {
    const modal = document.getElementById('receiptModal');
    if (modal) {
        if (show) modal.classList.remove('hidden');
        else modal.classList.add('hidden');
    }
}

function showReceipt(tx) {
    if (!tx.rollNo || !tx.course) {
        const studentObj = appState.students.find(s => s.name === tx.name);
        if (studentObj) {
            tx.rollNo = studentObj.rollNo;
            tx.course = studentObj.course;
        }
    }

    if (!tx.date || tx.date === "आजच" || tx.date === "काल" || tx.date === "परवा" || tx.date === "नुकतेच") {
        const dateOpts = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        tx.date = new Date().toLocaleString('en-IN', dateOpts);
    }

    document.getElementById('rNo').innerText = tx.id || '#REC-UNKNOWN';
    document.getElementById('rDate').innerText = tx.date || '--/--/----';
    document.getElementById('rName').innerText = tx.name || '---';
    document.getElementById('rRoll').innerText = tx.rollNo || '---';
    document.getElementById('rCourse').innerText = tx.course || '---';
    document.getElementById('rPaidAmt').innerText = `₹${Number(tx.amount).toLocaleString()}`;
    document.getElementById('rDueAmt').innerText = `₹${Number(tx.remainingDue !== undefined ? tx.remainingDue : 0).toLocaleString()}`;
    
    changeLanguage(appState.currentLang);
    toggleReceiptModal(true);
}

function viewReceiptFromTx(txId) {
    let tx = appState.transactions.find(t => t.id === txId);
    
    if (!tx) {
        const legacyTx = appState.transactions.find(t => t.id === txId || (t.name && t.amount && !t.id));
        if (legacyTx) {
            tx = {
                id: txId || "REC-DEMO",
                name: legacyTx.name,
                rollNo: "N/A",
                course: "Course",
                amount: legacyTx.amount,
                date: legacyTx.date,
                remainingDue: 0
            };
        }
    }

    if (tx) {
        showReceipt(tx);
    } else {
        alert("पावती सापडली नाही!");
    }
}

// १६. फी पावती जनरेट करणे
document.getElementById('feeCollectionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const sIdx = document.getElementById('feeStudentSelect').value;
    const amt = Number(document.getElementById('feePayAmount').value);

    if (sIdx === "") return;

    let student = appState.students[sIdx];
    let due = student.totalFees - student.paidFees;

    if (amt > due) {
        alert(`भरण्याची रक्कम थकीत रकमेपेक्षा (₹${due}) जास्त असू शकत नाही.`);
        return;
    }

    student.paidFees += amt;
    
    const recId = "REC-" + Math.floor(100000 + Math.random() * 900000);
    const dateOpts = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const dateStr = new Date().toLocaleString('en-IN', dateOpts);
    
    const newTx = {
        id: recId,
        name: student.name,
        rollNo: student.rollNo,
        course: student.course,
        amount: amt,
        date: dateStr,
        remainingDue: (due - amt)
    };

    appState.transactions.unshift(newTx);

    renderAll();
    document.getElementById('feeCollectionForm').reset();
    updateCharts();
    
    showReceipt(newTx);
});

// १७. डेटा डिलीट करणे
function deleteStudent(idx) {
    if (confirm('तुम्हाला खात्री आहे की हा विद्यार्थी डेटाबेसमधून काढून टाकायचा आहे?')) {
        appState.students.splice(idx, 1);
        renderAll();
        updateCharts();
    }
}

// १८. सर्च
function searchStudents() {
    const term = document.getElementById('studentSearch').value.toLowerCase();
    let filtered = appState.students;
    if (appState.currentRole === 'teacher' && appState.currentCourse !== 'all') {
        filtered = appState.students.filter(s => s.course === appState.currentCourse);
    }
    filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(term) || s.rollNo.includes(term)
    );
    
    const tbody = document.getElementById('studentTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        filtered.forEach((s, idx) => {
            let globalIdx = appState.students.findIndex(original => original.id === s.id);
            if (globalIdx === -1) globalIdx = idx;

            let due = s.totalFees - s.paidFees;
            let upiLink = `upi://pay?pa=${appState.upiId}&pn=EduManage%20Institute&am=${due}&cu=INR&tn=Roll-${s.rollNo}-Fees`;
            let qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiLink)}`;
            
            let grade = getGrade(s.marks || 0);
            let badgeClass = getGradeBadgeClass(grade);

            let actionButtons = appState.currentRole === 'admin' ? `
                <button onclick="editStudent(${globalIdx})" class="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 p-2 rounded-xl transition duration-150"><i class="fa-regular fa-pen-to-square"></i></button>
                <button onclick="deleteStudent(${globalIdx})" class="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-xl transition duration-150"><i class="fa-regular fa-trash-can"></i></button>
            ` : `<span class="text-xs text-gray-400 font-semibold italic">No Rights</span>`;

            tbody.innerHTML += `
                <tr class="hover:bg-slate-50/50 transition">
                    <td class="p-4 pl-6">
                        <img src="${s.photo || defaultAvatar}" class="student-avatar" alt="Photo">
                    </td>
                    <td class="p-4 font-bold text-slate-800">${s.rollNo}</td>
                    <td class="p-4 font-semibold text-slate-700">${s.name}</td>
                    <td class="p-4"><span class="bg-indigo-50 text-indigo-700 text-xs px-2.5 py-1.5 rounded-lg font-bold border border-indigo-100/50">${s.course}</span></td>
                    <td class="p-4">
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-slate-600">${s.phone || 'N/A'}</span>
                            ${s.phone ? `
                                <a href="tel:${s.phone}" class="text-indigo-500 hover:text-indigo-700"><i class="fa-solid fa-phone text-xs"></i></a>
                                <a href="https://wa.me/91${s.phone}" target="_blank" class="text-emerald-500 hover:text-emerald-700"><i class="fa-brands fa-whatsapp text-xs"></i></a>
                            ` : ''}
                        </div>
                    </td>
                    <td class="p-4 font-bold text-slate-700">${s.marks || 0} / 100</td>
                    <td class="p-4">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold border ${badgeClass}">${grade}</span>
                    </td>
                    <td class="p-4">
                        ${due > 0 ? `
                            <img src="${qrUrl}" class="qr-thumbnail" onclick="showQrModal('${qrUrl}', '${s.name}', '${s.rollNo}', ${due})" alt="QR">
                        ` : `
                            <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">Paid</span>
                        `}
                    </td>
                    <td class="p-4 text-emerald-600 font-bold">₹${s.paidFees.toLocaleString()}</td>
                    <td class="p-4 text-red-500 font-bold">₹${due.toLocaleString()}</td>
                    <td class="p-4 pr-6 text-right space-x-1">${actionButtons}</td>
                </tr>
            `;
        });
    }
}

// १९. चार्ट्स
function initCharts() {
    const ctx1 = document.getElementById('collectionChart');
    if (ctx1) {
        collectionChart = new Chart(ctx1.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'गोळा झालेली फी (₹)',
                    data: [15000, 32000, 45000, 20000, 50000, 85000],
                    backgroundColor: '#4f46e5',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    const ctx2 = document.getElementById('ratioChart');
    if (ctx2) {
        ratioChart = new Chart(ctx2.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['हजर (Present)', 'गैरहजर (Absent)'],
                datasets: [{
                    data: [80, 20],
                    backgroundColor: ['#10b981', '#f43f5e'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

function updateCharts() {
    if (ratioChart) {
        let filteredStudents = appState.students;
        if (appState.currentRole === 'teacher' && appState.currentCourse !== 'all') {
            filteredStudents = appState.students.filter(s => s.course === appState.currentCourse);
        }
        let presentCount = filteredStudents.filter(s => s.presentToday).length;
        let absentCount = filteredStudents.length - presentCount;
        
        ratioChart.data.datasets[0].data = [presentCount, absentCount];
        ratioChart.update();
    }
}