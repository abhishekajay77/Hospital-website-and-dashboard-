import{e as m}from"./firebase-BK5hmCqo.js";import"https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";import"https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";lucide.createIcons();const b={NEUROLOGY:[{name:"Dr. Arjun Nair",qual:"MBBS, MD, DM (Neurology)",time:"12:00 PM – 2:00 PM"},{name:"Dr. Divya Sharma",qual:"MBBS, MD (Neurology)",time:"3:00 PM – 4:00 PM"}],ENT:[{name:"Dr. Meera Menon",qual:"MBBS, MS (ENT)",time:"10:00 AM – 12:00 PM"},{name:"Dr. Rohit Kumar",qual:"MBBS, DLO",time:"2:00 PM – 4:00 PM"}],UROLOGY:[{name:"Dr. Rahul Kumar",qual:"MBBS, MS, MCh (Urology)",time:"9:00 AM – 11:00 AM"},{name:"Dr. Neha Reddy",qual:"MBBS, MS",time:"1:00 PM – 3:00 PM"}],PEDIATRICS:[{name:"Dr. Priya Nair",qual:"MBBS, MD (Pediatrics)",time:"9:30 AM – 11:30 AM"},{name:"Dr. Sanjay Rao",qual:"MBBS, DCH",time:"2:00 PM – 5:00 PM"}],GYNAECOLOGY:[{name:"Dr. Kavya Iyer",qual:"MBBS, MD, DGO",time:"10:00 AM – 1:00 PM"},{name:"Dr. Anjali Das",qual:"MBBS, MS (OBG)",time:"3:00 PM – 5:00 PM"}],"GENERAL MEDICINE":[{name:"Dr. Vivek Menon",qual:"MBBS, MD (Internal Medicine)",time:"9:00 AM – 12:00 PM"},{name:"Dr. Akash Pillai",qual:"MBBS, MD",time:"4:00 PM – 6:00 PM"},{name:"Dr. Cristy Joseph",qual:"MBBS, DNB",time:"7:00 PM – 9:00 PM"}],ORTHO:[{name:"Dr. Rohit Das",qual:"MBBS, MS (Ortho)",time:"11:00 AM – 2:00 PM"},{name:"Dr. Kiran Nair",qual:"MBBS, D.Ortho",time:"3:00 PM – 5:00 PM"}]};async function M(){try{if(await m("CREATE TABLE IF NOT EXISTS doctors (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, qual TEXT NOT NULL, department TEXT NOT NULL, time TEXT NOT NULL, maxSlots INTEGER DEFAULT 15, onLeave INTEGER DEFAULT 0)"),await m(`CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT, 
      userId TEXT, 
      patientName TEXT NOT NULL, 
      patientAge TEXT, 
      patientGender TEXT, 
      patientPhone TEXT, 
      patientAddress TEXT, 
      patientPincode TEXT, 
      department TEXT NOT NULL, 
      doctorName TEXT NOT NULL, 
      doctorTime TEXT NOT NULL, 
      date TEXT NOT NULL, 
      token TEXT NOT NULL, 
      status TEXT NOT NULL,
      userName TEXT,
      userEmail TEXT
    )`),(await m("SELECT COUNT(*) as count FROM doctors")).rows[0].count===0){console.log("Seeding default doctors...");for(const n in b)for(const t of b[n])await m("INSERT INTO doctors (name, qual, department, time, maxSlots, onLeave) VALUES (?, ?, ?, ?, 15, 0)",[t.name,t.qual,n,t.time])}}catch(o){console.error("Failed to init DB tables",o)}}M();const B=document.getElementById("login-form");B.addEventListener("submit",o=>{o.preventDefault();const n=document.getElementById("login-username").value,t=document.getElementById("login-password").value;n==="admin"&&t==="esa123"?(sessionStorage.setItem("adminLoggedIn","true"),w()):document.getElementById("login-error").textContent="Invalid username or password"});document.getElementById("logout-btn").addEventListener("click",()=>{sessionStorage.removeItem("adminLoggedIn"),window.location.reload()});function x(){sessionStorage.getItem("adminLoggedIn")==="true"&&w()}function w(){document.getElementById("login-screen").classList.remove("active"),document.getElementById("dashboard-screen").classList.add("active"),p(),window.dashboardSyncInterval||(window.dashboardSyncInterval=setInterval(p,1e4))}document.querySelectorAll(".nav-item[data-target]").forEach(o=>{o.addEventListener("click",n=>{n.preventDefault(),document.querySelectorAll(".nav-item").forEach(i=>i.classList.remove("active")),n.currentTarget.classList.add("active");const t=n.currentTarget.getAttribute("data-target");document.querySelectorAll(".view").forEach(i=>i.classList.remove("active")),document.getElementById(t).classList.add("active"),document.getElementById("page-title").textContent=n.currentTarget.textContent.trim()})});async function f(){try{const o=await m("SELECT * FROM doctors"),n={};return o.rows&&o.rows.forEach(t=>{const i=t.department;n[i]||(n[i]=[]),n[i].push({id:t.id,name:t.name,qual:t.qual,time:t.time,maxSlots:t.maxSlots||15,onLeave:t.onLeave||0})}),n}catch(o){console.error("Failed to get doctors",o)}return{}}async function g(){try{const o=await m("SELECT * FROM appointments ORDER BY id DESC");if(o.rows)return o.rows.map(n=>({id:n.id,userId:n.userId,patientName:n.patientName,patientAge:n.patientAge,patientGender:n.patientGender,patientPhone:n.patientPhone,patientAddress:n.patientAddress,patientPincode:n.patientPincode,department:n.department,doctorName:n.doctorName,doctorTime:n.doctorTime,date:n.date,token:n.token,status:n.status,userName:n.userName,userEmail:n.userEmail}))}catch(o){console.error("Failed to get appointments",o)}return[]}function P(o){try{const n=o.split(/[–—-]/);if(n.length<2)return!1;const i=n[1].trim().match(/(\d+)(?::(\d+))?\s*(AM|PM)/i);if(!i)return!1;let e=parseInt(i[1]),d=i[2]?parseInt(i[2]):0,a=i[3].toUpperCase();a==="PM"&&e<12&&(e+=12),a==="AM"&&e===12&&(e=0);const s=new Date,c=new Date;return c.setHours(e,d,0,0),s>c}catch{return!1}}async function O(){const o=await m("SELECT * FROM appointments WHERE status = 'Active'");if(!o.rows)return;const t=new Date().toLocaleDateString();for(const i of o.rows){let e=!1;const d=new Date(i.date),a=new Date(t);(d<a||i.date===t&&P(i.doctorTime||""))&&(e=!0),e&&await m("UPDATE appointments SET status = 'Cancelled' WHERE id = ?",[i.id])}}async function p(){await O(),await R(),await C(),await h(),await $()}async function R(){const o=await f();let n=0;for(const d in o)n+=o[d].length;const t=await g(),i=new Date().toLocaleDateString(),e=t.filter(d=>d.date===i).length;document.getElementById("stat-doctors").textContent=n,document.getElementById("stat-appointments").textContent=t.length,document.getElementById("stat-today").textContent=e}async function C(){const o=document.getElementById("doctors-table-body");o.innerHTML="";const n=await f();for(const t in n)n[t].forEach(i=>{const e=document.createElement("tr"),d=Number(i.onLeave)===1;e.innerHTML=`
        <td><strong>${i.name}</strong><br><small style="color:#64748b">${i.qual||"Specialist"}</small></td>
        <td><span style="background:#eff6ff; color:#2563eb; padding:0.2rem 0.6rem; border-radius:4px; font-size:0.85rem;">${t}</span></td>
        <td>${i.time} <br> <small>Slots: ${Number(i.maxSlots)||15}</small></td>
        <td>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <button class="btn-sm btn-outline" onclick="openEditDoctorModal(${i.id})">Edit</button>
            <button class="btn-sm ${d?"btn-danger":"btn-success"}" onclick="toggleDoctorLeave(${i.id}, ${i.onLeave||0})">
              ${d?"End Leave":"Set Leave"}
            </button>
            <button class="btn-sm btn-danger" onclick="deleteDoctor(${i.id})"><i data-lucide="trash-2" style="width:14px; height:14px;"></i></button>
          </div>
        </td>
      `,o.appendChild(e)});lucide.createIcons()}document.getElementById("add-doctor-form").addEventListener("submit",async o=>{o.preventDefault();const n=document.getElementById("doc-name").value,t=document.getElementById("doc-qual").value,i=document.getElementById("doc-dept").value,e=document.getElementById("doc-time").value,d=document.getElementById("doc-slots").value||15;try{await m("INSERT INTO doctors (name, qual, department, time, maxSlots, onLeave) VALUES (?, ?, ?, ?, ?, 0)",[n,t,i,e,d]),await p(),o.target.reset()}catch(a){console.error("Failed to add doctor",a)}});window.deleteDoctor=async function(o){if(confirm("Are you sure you want to delete this doctor?"))try{await m("DELETE FROM doctors WHERE id = ?",[o]);const n=window.scrollY;await p(),window.scrollTo(0,n)}catch(n){console.error("Failed to delete doctor",n)}};window.toggleDoctorLeave=async function(o,n){try{const t=Number(n)===1?0:1;await m("UPDATE doctors SET onLeave = ? WHERE id = ?",[t,o]);const i=window.scrollY;await p(),window.scrollTo(0,i)}catch(t){console.error("Failed to toggle leave",t)}};window.openEditDoctorModal=async function(o){const n=await f();let t=null,i=null;for(const e in n){const d=n[e].find(a=>a.id==o);if(d){t=d,i=e;break}}t&&(document.getElementById("edit-doc-index").value=o,document.getElementById("edit-doc-name").value=t.name,document.getElementById("edit-doc-qual").value=t.qual||"",document.getElementById("edit-doc-dept").value=i,document.getElementById("edit-doc-time").value=t.time,document.getElementById("edit-doc-slots").value=t.maxSlots||15,document.getElementById("edit-doctor-modal").classList.add("active"))};window.closeEditDoctorModal=function(){document.getElementById("edit-doctor-modal").classList.remove("active")};document.getElementById("edit-doctor-form").addEventListener("submit",async o=>{o.preventDefault();const n=document.getElementById("edit-doc-index").value,t=document.getElementById("edit-doc-name").value,i=document.getElementById("edit-doc-qual").value,e=document.getElementById("edit-doc-dept").value,d=document.getElementById("edit-doc-time").value,a=document.getElementById("edit-doc-slots").value||15;try{await m("UPDATE doctors SET name = ?, qual = ?, department = ?, time = ?, maxSlots = ? WHERE id = ?",[t,i,e,d,a,n]),await p(),closeEditDoctorModal()}catch(s){console.error("Failed to edit doctor",s)}});async function h(o=""){const n=document.getElementById("appointments-table-body");n.innerHTML="";let t=await g();o&&(t=t.filter(e=>(e.patient?e.patient.name:e.patientName).toLowerCase().includes(o.toLowerCase())));const i=new Date().toLocaleDateString();t.forEach((e,d)=>{const a=document.createElement("tr");e.date===i&&a.classList.add("highlight-today");const s=e.patient?e.patient.name:e.patientName,c=e.doctor&&typeof e.doctor=="object"?e.doctor.name:e.doctorName||e.doctor,l=e.status||"Active",u=e.userEmail||e.userName||"Guest Walk-in";let r='<i data-lucide="check-circle" class="status-icon-active"></i>';l==="Cancelled"?r='<i data-lucide="x-circle" class="status-icon-cancelled"></i>':l==="Completed"&&(r='<i data-lucide="check-circle-2" class="status-icon-completed"></i>'),a.innerHTML=`
      <td>${e.date}</td>
      <td><strong>${e.token}</strong></td>
      <td>${s}</td>
      <td>${e.department}</td>
      <td>${c}</td>
      <td><span style="font-size: 0.85rem; color: #64748b;">${u}</span></td>
      <td>
        <div class="status-cell">
          ${r}
          <span>${l}</span>
        </div>
      </td>
      <td>
        <button class="btn-sm btn-outline" onclick="viewAppointmentDetails(${e.id})">
          <i data-lucide="eye" style="width:14px; height:14px;"></i> View
        </button>
      </td>
    `,n.appendChild(a)}),lucide.createIcons()}window.viewAppointmentDetails=async function(o){const t=(await g()).find(y=>y.id==o);if(!t){console.error("Appointment not found for ID:",o);return}const i=t.patient?t.patient.name:t.patientName||"N/A",e=t.patient?t.patient.age:t.patientAge||"N/A",d=t.patient?t.patient.gender:t.patientGender||"N/A";t.patient?t.patient.phone:t.patientPhone;const a=t.patient?t.patient.address:t.patientAddress||"N/A",s=t.patient?t.patient.pincode:t.patientPincode||"N/A",c=t.doctor&&typeof t.doctor=="object"?t.doctor.name:t.doctorName||t.doctor,l=t.doctor&&typeof t.doctor=="object"?t.doctor.time:t.doctorTime||t.time;t.userName;const u=t.userEmail||"N/A";t.status;const r=document.getElementById("appointment-details-content");r.innerHTML=`
    <div class="ticket" style="border: 1px solid var(--border-color); border-radius: 12px; overflow: hidden;">
      <div class="ticket-header" style="background: var(--primary); color: white; padding: 1.5rem; text-align: center;">
        <h3 style="margin: 0; font-size: 1.25rem;">ESA HOSPITAL</h3>
        <p style="margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.8rem;">Digital Appointment Record</p>
      </div>
      <div class="ticket-body" style="padding: 1.5rem; background: white;">
        
        <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);">
          <h4 style="color: var(--primary); font-size: 0.75rem; margin-bottom: 0.75rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.4rem;">PATIENT INFORMATION</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
              <span style="display: block; font-size: 0.7rem; color: #64748b; font-weight: bold;">Name</span>
              <span style="font-weight: 600; font-size: 0.95rem;">${i}</span>
            </div>
            <div>
              <span style="display: block; font-size: 0.7rem; color: #64748b; font-weight: bold;">Age / Gender</span>
              <span style="font-weight: 600; font-size: 0.95rem;">${e} / ${d}</span>
            </div>
            <div style="grid-column: 1 / -1;">
              <span style="display: block; font-size: 0.7rem; color: #64748b; font-weight: bold;">Address</span>
              <span style="font-size: 0.85rem;">${a}, ${s}</span>
            </div>
          </div>
        </div>

        <div style="margin-bottom: 1.5rem;">
          <h4 style="color: var(--primary); font-size: 0.75rem; margin-bottom: 0.75rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.4rem;">CONSULTATION DETAILS</h4>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem;">
            <span style="color: #64748b; font-weight: bold; font-size: 0.8rem;">Department</span>
            <span style="font-weight: 500; font-size: 0.9rem;">${t.department}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem;">
            <span style="color: #64748b; font-weight: bold; font-size: 0.8rem;">Consultant</span>
            <span style="font-weight: 500; font-size: 0.9rem;">${c}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem;">
            <span style="color: #64748b; font-weight: bold; font-size: 0.8rem;">Date & Time</span>
            <span style="font-weight: 500; font-size: 0.9rem;">${t.date} | ${l}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #64748b; font-weight: bold; font-size: 0.8rem;">Registered By</span>
            <span style="font-weight: 500; font-size: 0.9rem;">${u}</span>
          </div>
        </div>

        <div style="background: #f1f5f9; padding: 1.25rem; border-radius: 12px; text-align: center;">
          <span style="color: #64748b; font-weight: bold; font-size: 0.75rem; letter-spacing: 0.05em;">TOKEN NUMBER</span>
          <div style="font-size: 2.25rem; font-weight: 800; color: var(--primary); margin: 0.25rem 0;">${t.token}</div>
          <div style="display: flex; justify-content: center; margin-top: 0.75rem;">
            <svg id="barcode-${o}"></svg>
          </div>
        </div>
      </div>
    </div>
  `,document.getElementById("view-appointment-modal").classList.add("active"),window.JsBarcode&&JsBarcode(`#barcode-${o}`,t.token,{format:"CODE128",width:2,height:40,displayValue:!1}),window.lucide&&lucide.createIcons()};window.closeViewAppointmentModal=function(){document.getElementById("view-appointment-modal").classList.remove("active")};document.getElementById("search-appointments").addEventListener("input",o=>{h(o.target.value)});async function $(){const o=document.getElementById("records-table-body");o.innerHTML="",(await g()).forEach(t=>{const i=t.patient?t.patient.name:t.patientName,e=t.doctor&&typeof t.doctor=="object"?t.doctor.name:t.doctorName||t.doctor,d=t.userEmail||t.userName||"Guest Walk-in",a=document.createElement("tr");a.innerHTML=`
      <td>${t.date}</td>
      <td><strong>${t.token}</strong></td>
      <td>${i}</td>
      <td>${e}</td>
      <td><span style="font-size: 0.85rem; color: #64748b;">${d}</span></td>
      <td>
        <button class="btn-sm btn-outline" onclick="downloadAdminPDF(${t.id})">
          <i data-lucide="download" style="width:14px; height:14px;"></i> Download PDF
        </button>
      </td>
    `,o.appendChild(a)}),lucide.createIcons()}window.downloadAdminPDF=async function(o){const t=(await g()).find(E=>E.id==o);if(!t){console.error("Appointment not found for ID:",o);return}const{jsPDF:i}=window.jspdf,e=new i("p","mm","a4"),d=210;e.setFont("helvetica","bold"),e.setFontSize(16),e.setTextColor(0,0,0),e.text("ESA HOSPITAL - ADMINISTRATIVE REPORT",105,20,{align:"center"}),e.setFontSize(12),e.setFont("helvetica","normal"),e.text("Appointment Full Details",105,28,{align:"center"}),e.setDrawColor(200,200,200),e.line(20,32,d-20,32);let a=45;const s=20,c=60,l=105,u=145,r=(E,S,v,L,A)=>{e.setFont("helvetica","bold"),e.setFontSize(10),e.setTextColor(100,100,100),e.text(E,L,v),e.setFont("helvetica","normal"),e.setTextColor(0,0,0);const T=e.splitTextToSize(String(S||"N/A"),80);return e.text(T,A,v),T.length*5};e.setFontSize(14),e.setFont("helvetica","bold"),e.text("System Information",s,a),a+=10,r("Record ID:",t.id,a,s,c),r("Current Status:",t.status||"Active",a,l,u),a+=8,r("Registered By:",t.userName||"N/A",a,s,c),r("Email:",t.userEmail||"N/A",a,l,u),a+=15,e.setLineWidth(.2),e.line(s,a,d-s,a),a+=10,e.setFontSize(14),e.setFont("helvetica","bold"),e.text("Patient Information",s,a),a+=10,r("Patient Name:",t.patient?t.patient.name:t.patientName,a,s,c),r("Age & Gender:",`${t.patient?t.patient.age:t.patientAge} / ${t.patient?t.patient.gender:t.patientGender}`,a,l,u),a+=8,r("Contact Phone:",t.patient?t.patient.phone:t.patientPhone,a,s,c);let y=r("Address:",t.patient?t.patient.address:t.patientAddress,a,l,u);a+=y>8?y:8,r("Pincode:",t.patient?t.patient.pincode:t.patientPincode,a,l,u),a+=15,e.line(s,a,d-s,a),a+=10,e.setFontSize(14),e.setFont("helvetica","bold"),e.text("Consultation Details",s,a),a+=10,r("Department:",t.department,a,s,c);const N=t.doctor&&typeof t.doctor=="object"?t.doctor.name:t.doctorName||t.doctor;r("Consulting Doctor:",N,a,l,u),a+=8,r("Appointment Date:",t.date,a,s,c);const D=t.doctor&&typeof t.doctor=="object"?t.doctor.time:t.doctorTime||"";r("Doctor Time Slot:",D,a,l,u),a+=15,e.line(s,a,d-s,a),a+=15,e.setFontSize(22),e.setTextColor(37,99,235),e.text(`Token: ${t.token}`,105,a,{align:"center"}),e.setFontSize(8),e.setTextColor(150,150,150),e.text(`Generated on ${new Date().toLocaleString()}`,105,280,{align:"center"});const I=(t.id||"98701").toString().padStart(6,"0");e.save(`ESA_Full_Details_${I}.pdf`)};x();document.getElementById("sidebar-toggle").addEventListener("click",()=>{document.querySelector(".sidebar").classList.toggle("active")});document.querySelectorAll(".nav-item").forEach(o=>{o.addEventListener("click",()=>{window.innerWidth<=768&&document.querySelector(".sidebar").classList.remove("active")})});document.addEventListener("click",o=>{const n=document.querySelector(".sidebar"),t=document.getElementById("sidebar-toggle");window.innerWidth<=768&&n.classList.contains("active")&&!n.contains(o.target)&&!t.contains(o.target)&&n.classList.remove("active")});
