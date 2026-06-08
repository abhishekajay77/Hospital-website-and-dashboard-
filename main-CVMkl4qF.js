import{e as c,a as g,p as C}from"./firebase-BK5hmCqo.js";import{signInWithPopup as L,signInWithEmailAndPassword as B,createUserWithEmailAndPassword as F,signOut as $,onAuthStateChanged as P}from"https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";import"https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";setTimeout(async()=>{try{await c("ALTER TABLE appointments ADD COLUMN userEmail TEXT")}catch{}try{await c("ALTER TABLE appointments ADD COLUMN userName TEXT")}catch{}},1e3);const S=[{name:"NEUROLOGY",icon:"brain",desc:"Brain & Nervous System"},{name:"ENT",icon:"ear",desc:"Ear, Nose & Throat"},{name:"UROLOGY",icon:"activity",desc:"Urinary Tract System"},{name:"PEDIATRICS",icon:"baby",desc:"Child Healthcare"},{name:"GYNAECOLOGY",icon:"heart-pulse",desc:"Women's Health"},{name:"ORTHO",icon:"bone",desc:"Bones & Joints"},{name:"GENERAL MEDICINE",icon:"stethoscope",desc:"Primary Healthcare"}];let u={};async function I(){try{const t=await c("SELECT * FROM doctors");u={},t.rows.forEach(n=>{const e=n.department;u[e]||(u[e]=[]),u[e].push({id:n.id,name:n.name,qual:n.qual,time:n.time,maxSlots:n.maxSlots||15,onLeave:n.onLeave||0})})}catch(t){console.error("Failed to fetch doctors",t)}}I();window.showToast=function(t,n="success"){const e=document.getElementById("toast-container");if(!e)return;const i=document.createElement("div");i.className=`toast ${n}`;let a="check-circle";n==="error"&&(a="alert-circle"),n==="info"&&(a="info"),i.innerHTML=`<i data-lucide="${a}"></i> <span>${t}</span>`,e.appendChild(i),window.lucide&&window.lucide.createIcons(),setTimeout(()=>{i.style.animation="fadeOut 0.3s forwards",setTimeout(()=>i.remove(),300)},3e3)};let s={id:null,status:null,patient:null,department:null,doctor:null,token:null};window.currentUser=null;let d=[];function w(t){if(t){const n=window.innerWidth-document.documentElement.clientWidth;document.documentElement.style.setProperty("--scrollbar-width",`${n}px`),document.body.classList.add("modal-open")}else document.body.classList.remove("modal-open"),document.documentElement.style.removeProperty("--scrollbar-width")}window.handleGoogleLogin=async function(){try{await L(g,C)}catch(t){console.error("Login Error:",t),showToast("Login failed. Please try again.","error")}};var A;(A=document.getElementById("email-login-form"))==null||A.addEventListener("submit",async function(t){t.preventDefault();const n=document.getElementById("login-email").value,e=document.getElementById("login-password").value;try{await B(g,n,e),showToast("Logged in successfully","success")}catch{showToast("Invalid email or password","error")}});window.handleEmailRegister=async function(){const t=document.getElementById("login-email").value,n=document.getElementById("login-password").value;if(!t||!n||n.length<6){showToast("Please enter an email and password (min 6 chars)","error");return}try{await F(g,t,n),showToast("Account created successfully","success")}catch(e){showToast("Failed to create account - "+e.message,"error")}};window.handleLogout=async function(){try{await $(g),showToast("Logged out successfully","info")}catch(t){console.error("Logout Error:",t)}};P(g,t=>{window.currentUser=t;const n=document.getElementById("user-profile"),e=document.getElementById("user-avatar");t?(n.style.display="flex",e.src=t.photoURL||"https://ui-avatars.com/api/?name="+t.displayName,h(t.uid),document.getElementById("page-login").classList.contains("active")&&navigateTo("page-home")):(n.style.display="none",d=[],navigateTo("page-login"))});async function h(t){try{d=(await c("SELECT * FROM appointments WHERE userId = ? ORDER BY id DESC",[t])).rows.map(e=>({id:e.id,userId:e.userId,patient:{name:e.patientName,age:e.patientAge,gender:e.patientGender,phone:e.patientPhone,address:e.patientAddress,pincode:e.patientPincode},department:e.department,doctor:{name:e.doctorName,time:e.doctorTime},date:e.date,token:e.token,status:e.status,userName:e.userName,userEmail:e.userEmail})),document.getElementById("page-my-appointments").classList.contains("active")?renderAppointments("current"):document.getElementById("page-previous-appointments").classList.contains("active")&&renderAppointments("previous")}catch(n){console.error("Error fetching appointments:",n)}}window.navigateTo=function(t){if(!window.currentUser&&t!=="page-login"&&(t="page-login"),document.querySelectorAll(".page").forEach(n=>{n.classList.remove("active")}),document.getElementById(t).classList.add("active"),window.scrollTo(0,0),t==="page-departments")M();else if(t==="page-my-appointments")renderAppointments("current");else if(t==="page-previous-appointments")renderAppointments("previous");else if(t==="page-register"){const n=document.getElementById("btn-autofill");n&&(d&&d.length>0?n.style.display="inline-flex":n.style.display="none")}window.lucide&&window.lucide.createIcons()};window.populatePatientFormFromHistory=function(){if(d&&d.length>0){const t=d[0].patient;document.getElementById("reg-name").value=t.name||"",document.getElementById("reg-age").value=t.age||"",document.getElementById("reg-gender").value=t.gender||"",document.getElementById("reg-phone").value=t.phone||"",document.getElementById("reg-address").value=t.address||"",document.getElementById("reg-pincode").value=t.pincode||"",showToast("Filled using your previous activity!","info")}};document.getElementById("registration-form").addEventListener("submit",function(t){t.preventDefault();const n=document.getElementById("reg-phone").value;if(n.length!==10){showToast("Phone number must be exactly 10 digits.","error");return}s.patient={name:document.getElementById("reg-name").value,age:Number(document.getElementById("reg-age").value),gender:document.getElementById("reg-gender").value,address:document.getElementById("reg-address").value,pincode:document.getElementById("reg-pincode").value,phone:n},navigateTo("page-departments")});function M(){const t=document.getElementById("department-list");t.innerHTML="",S.forEach(n=>{const e=document.createElement("div");e.className="dept-card",e.innerHTML=`
      <div class="dept-icon"><i data-lucide="${n.icon}"></i></div>
      <div class="dept-card-content">
        <h4>${n.name}</h4>
        <p>${n.desc}</p>
      </div>
    `,e.onclick=()=>O(n.name),t.appendChild(e)}),window.lucide&&window.lucide.createIcons()}function O(t){s.department=t,renderDoctors(t),navigateTo("page-doctors")}function k(t){try{const n=t.split(/[–—-]/);if(n.length<2)return!1;const i=n[1].trim().match(/(\d+)(?::(\d+))?\s*(AM|PM)/i);if(!i)return!1;let a=parseInt(i[1]),o=i[2]?parseInt(i[2]):0,l=i[3].toUpperCase();l==="PM"&&a<12&&(a+=12),l==="AM"&&a===12&&(a=0);const r=new Date,m=new Date;return m.setHours(a,o,0,0),r>m}catch{return!1}}window.renderDoctors=async function(t,n=!1){const e=document.getElementById("doctor-list");n||(document.getElementById("selected-dept-name").textContent=t,e.innerHTML='<div class="text-center" style="grid-column: 1/-1; padding: 2rem;"><i data-lucide="loader-2" class="spin"></i> Checking availability...</div>',window.lucide&&window.lucide.createIcons()),await I();const i=new Date().toLocaleDateString(),a=u[t]||[];try{const o=await c("SELECT doctorName, COUNT(*) as count FROM appointments WHERE date = ? AND status != 'Cancelled' GROUP BY doctorName",[i]),l={};o.rows&&o.rows.forEach(r=>{l[r.doctorName]=r.count}),e.innerHTML="",e.className="grid-doctors",a.forEach(r=>{const m=Number(l[r.name])||0,N=Number(r.maxSlots)||15,b=Number(r.onLeave)===1,x=N-m,E=x<=0,T=k(r.time),p=document.createElement("div");p.className=`doctor-card ${E||b||T?"fully-booked":""}`;let v=`${x} Slots Available`,y="success",f="check-circle-2";b?(v="On Leave / Unavailable",y="danger",f="clock-off"):T?(v="Consultation Over Today",y="danger",f="history"):E&&(v="Fully Booked",y="danger",f="ban"),p.innerHTML=`
        <div class="doctor-avatar"><i data-lucide="user-round"></i></div>
        <div class="doctor-info">
          <h4>${r.name}</h4>
          <span class="doctor-qual">${r.qual}</span>
          <div class="time-slot-badge"><i data-lucide="clock"></i> ${r.time}</div>
          <div class="slots-badge ${y}">
            <i data-lucide="${f}"></i> 
            ${v}
          </div>
        </div>
      `,!E&&!b&&!T?p.onclick=()=>R(r):(p.style.cursor="not-allowed",p.style.opacity="0.7"),e.appendChild(p)})}catch(o){console.error("Failed to render doctors with availability",o),e.innerHTML='<div class="text-center" style="grid-column: 1/-1; color: var(--error);">Error loading availability. Please try again.</div>'}window.lucide&&window.lucide.createIcons()};function R(t){s.doctor=t,z(),navigateTo("page-review")}function z(){if(!s.patient){showToast("Patient information missing. Please register again.","error"),navigateTo("page-home");return}const t=document.getElementById("review-details");t.innerHTML=`
    <div class="ticket" style="margin: 0 auto; text-align: left; box-shadow: none; border: 1px solid var(--border-color);">
      <div class="ticket-header" style="border-radius: var(--radius-xl) var(--radius-xl) 0 0;">
        <h3>ESA HOSPITAL</h3>
        <p>Appointment Review</p>
      </div>
      <div class="ticket-divider"></div>
      <div class="ticket-body" style="padding: 1.5rem;">
        <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.85rem; color: var(--primary); margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.25rem;">PATIENT INFORMATION</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
            <div>
              <span class="ticket-label">Name</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${s.patient.name}</span>
            </div>
            <div>
              <span class="ticket-label">Age/Gender</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${s.patient.age} / ${s.patient.gender}</span>
            </div>
            <div style="grid-column: 1 / -1;">
              <span class="ticket-label">Phone</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${s.patient.phone}</span>
            </div>
          </div>
        </div>
        <div>
          <h4 style="font-size: 0.85rem; color: var(--primary); margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.25rem;">APPOINTMENT DETAILS</h4>
          <div class="ticket-row">
            <span class="ticket-label">Department</span>
            <span class="ticket-value">${s.department}</span>
          </div>
          <div class="ticket-row">
            <span class="ticket-label">Consulting Doctor</span>
            <span class="ticket-value">${s.doctor.name}</span>
          </div>
          <div class="ticket-row">
            <span class="ticket-label">Date & Time</span>
            <span class="ticket-value">${new Date().toLocaleDateString()} | ${s.doctor.time}</span>
          </div>
        </div>
      </div>
    </div>
  `,window.lucide&&window.lucide.createIcons()}async function U(t,n){try{const e=await c("SELECT COUNT(*) as count FROM appointments WHERE doctorName = ? AND date = ? AND status != 'Cancelled'",[t,n]),i=e.rows&&e.rows[0]?e.rows[0].count:0;return{token:(i*3+1).toString().padStart(2,"0"),totalBooked:i}}catch(e){return console.error("Token generation error",e),{token:"01",totalBooked:0}}}window.finalizeAppointment=async function(){if(!window.currentUser){showToast("Please log in to book an appointment","error"),navigateTo("page-login");return}const t=new Date().toLocaleDateString(),n=Number(s.doctor.maxSlots)||15,{token:e,totalBooked:i}=await U(s.doctor.name,t);if(i>=n){showToast("Sorry, this doctor is now fully booked for today.","error"),renderDoctors(s.department),navigateTo("page-doctors");return}s.id=Date.now().toString(),s.status="Active",s.token=e,s.date=t,s.userId=window.currentUser.uid,s.userName=window.currentUser.displayName||(window.currentUser.email?window.currentUser.email.split("@")[0]:"User"),s.userEmail=window.currentUser.email||"N/A";try{try{const o=await c(`INSERT INTO appointments 
          (userId, patientName, patientAge, patientGender, patientPhone, patientAddress, patientPincode, 
           department, doctorName, doctorTime, date, token, status, userName, userEmail) 
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[s.userId||null,s.patient.name,s.patient.age,s.patient.gender,s.patient.phone,s.patient.address,s.patient.pincode,s.department,s.doctor.name,s.doctor.time,s.date,s.token,s.status||"Active",s.userName,s.userEmail]);s.id=o.lastInsertRowid,h(window.currentUser.uid)}catch(o){console.error("Failed to save appointment to Turso",o)}const a=document.getElementById("receipt-details");a.innerHTML=`
      <div class="ticket">
        <div class="ticket-header" style="background: var(--primary); color: white; padding: 1.5rem; border-radius: 12px 12px 0 0; text-align: center;">
          <h3 style="margin: 0; font-size: 1.5rem;">ESA HOSPITAL</h3>
          <p style="margin: 0.25rem 0 0; opacity: 0.9; font-size: 0.85rem;">Excellence in Healthcare, Every Day</p>
        </div>
        <div class="ticket-body" style="padding: 1.5rem; background: white; border: 1px solid var(--border-color); border-top: none; border-radius: 0 0 12px 12px;">
          
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);">
            <h4 style="color: var(--primary); font-size: 0.8rem; margin-bottom: 0.75rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.4rem;">PATIENT INFORMATION</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <span style="display: block; font-size: 0.75rem; color: #64748b; font-weight: bold;">Name</span>
                <span style="font-weight: 600; font-size: 1rem;">${s.patient.name}</span>
              </div>
              <div>
                <span style="display: block; font-size: 0.75rem; color: #64748b; font-weight: bold;">Age / Gender</span>
                <span style="font-weight: 600; font-size: 1rem;">${s.patient.age} / ${s.patient.gender}</span>
              </div>
              <div style="grid-column: 1 / -1;">
                <span style="display: block; font-size: 0.75rem; color: #64748b; font-weight: bold;">Registered Account</span>
                <span style="font-size: 0.9rem;">${s.userEmail}</span>
              </div>
            </div>
          </div>

          <div style="margin-bottom: 2rem;">
            <h4 style="color: var(--primary); font-size: 0.8rem; margin-bottom: 0.75rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.4rem;">APPOINTMENT DETAILS</h4>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: #64748b; font-weight: bold; font-size: 0.85rem;">Department</span>
              <span style="font-weight: 500;">${s.department}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="color: #64748b; font-weight: bold; font-size: 0.85rem;">Consultant</span>
              <span style="font-weight: 500;">${s.doctor.name}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #64748b; font-weight: bold; font-size: 0.85rem;">Date & Time</span>
              <span style="font-weight: 500;">${s.date} | ${s.doctor.time}</span>
            </div>
          </div>

          <div style="background: #f1f5f9; padding: 1.5rem; border-radius: 12px; text-align: center;">
            <span style="color: #64748b; font-weight: bold; font-size: 0.8rem; letter-spacing: 0.05em;">TOKEN NUMBER</span>
            <div style="font-size: 2.5rem; font-weight: 800; color: var(--primary); margin: 0.5rem 0;">${s.token}</div>
            <div style="display: flex; justify-content: center; margin-top: 1rem;">
              <svg id="receipt-barcode"></svg>
            </div>
          </div>
        </div>
      </div>
    `,window.JsBarcode&&JsBarcode("#receipt-barcode",s.token,{format:"CODE128",width:2,height:50,displayValue:!1,margin:0}),navigateTo("page-confirmation")}catch(a){console.error("Error booking appointment:",a),showToast("Failed to book appointment. Please try again.","error")}};window.finishAppointment=function(){document.getElementById("registration-form").reset(),s={id:null,status:null,patient:null,department:null,doctor:null,token:null},navigateTo("page-home")};function D(t){const{jsPDF:n}=window.jspdf,e=new n("p","mm","a4"),i=210,a=20;e.setFillColor(15,23,42),e.rect(0,0,i,50,"F"),e.setTextColor(255,255,255),e.setFont("helvetica","bold"),e.setFontSize(28),e.text("ESA HOSPITAL",i/2,25,{align:"center"}),e.setFontSize(10),e.setFont("helvetica","normal"),e.text("Excellence in Healthcare, Every Day",i/2,33,{align:"center"}),e.text("Kottayam, Kerala | Ph: +91 98765 43210",i/2,39,{align:"center"});let o=65;e.setTextColor(37,99,235),e.setFontSize(14),e.setFont("helvetica","bold"),e.text("OUTPATIENT APPOINTMENT RECEIPT",i/2,o,{align:"center"}),o+=15,e.setFillColor(248,250,252),e.rect(a,o,i-a*2,8,"F"),e.setTextColor(30,41,59),e.setFontSize(10),e.text("PATIENT INFORMATION",a+5,o+6),o+=15,e.setTextColor(100,116,139),e.text("Name:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.patient.name,a+40,o),e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Age/Gender:",i/2+10,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(`${t.patient.age} Yrs / ${t.patient.gender}`,i/2+50,o),o+=10,e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Phone:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.patient.phone,a+40,o),o+=10,e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Address:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold");const l=`${t.patient.address||"N/A"}, PIN: ${t.patient.pincode||"N/A"}`;e.text(l,a+40,o),o+=15,e.setFillColor(248,250,252),e.rect(a,o,i-a*2,8,"F"),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text("APPOINTMENT DETAILS",a+5,o+6),o+=15,e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Department:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.department,a+40,o),o+=10,e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Doctor:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.doctor.name||t.doctor,a+40,o),o+=10,e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Date:",a+5,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.date,a+40,o),e.setTextColor(100,116,139),e.setFont("helvetica","normal"),e.text("Time:",i/2+10,o),e.setTextColor(30,41,59),e.setFont("helvetica","bold"),e.text(t.doctor.time||"",i/2+25,o),o+=15,e.setDrawColor(226,232,240),e.line(a+5,o,i-a-5,o),o+=15,e.setTextColor(100,116,139),e.setFontSize(12),e.setFont("helvetica","bold"),e.text("TOKEN NUMBER",i/2,o,{align:"center"}),o+=15,e.setTextColor(37,99,235),e.setFontSize(48),e.text(t.token,i/2,o,{align:"center"});try{const r=document.createElement("canvas");window.JsBarcode(r,t.token,{format:"CODE128",displayValue:!1,width:4,height:60,margin:0});const m=r.toDataURL("image/png");e.addImage(m,"PNG",i/2-30,o+5,60,15)}catch{console.warn("Barcode skipped.")}e.setDrawColor(226,232,240),e.rect(a,55,i-a*2,200),o=265,e.setTextColor(100,116,139),e.setFontSize(9),e.setFont("helvetica","italic"),e.text("* Please arrive at the hospital 15 minutes prior to your scheduled time.",i/2,o,{align:"center"}),e.text("* This is a computer-generated receipt and does not require a physical signature.",i/2,o+5,{align:"center"}),o+=15,e.setFont("helvetica","normal"),e.setFontSize(8),e.text(`Generated on: ${new Date().toLocaleDateString()}, ${new Date().toLocaleTimeString()}`,i/2,o,{align:"center"}),e.save(`ESA_Receipt_${t.token}.pdf`)}async function H(){const t=await c("SELECT * FROM appointments WHERE status = 'Active'");if(!t.rows)return;const e=new Date().toLocaleDateString();for(const i of t.rows){let a=!1;const o=new Date(i.date),l=new Date(e);(o<l||i.date===e&&k(i.doctorTime||""))&&(a=!0),a&&(console.log(`Auto-cancelling expired appointment: ${i.id}`),await c("UPDATE appointments SET status = 'Cancelled' WHERE id = ?",[i.id]))}}setTimeout(H,2e3);window.downloadAppointmentPDF=function(){D(s)};window.renderAppointments=function(t){const n=t==="current"?"current-appointments-list":"previous-appointments-list",e=document.getElementById(n);e.innerHTML="";let i=[];if(t==="current"?d.length>0&&(i=[d[0]]):i=[...d],i.length===0){e.innerHTML='<div class="empty-state">No appointments found.</div>';return}i.forEach(a=>{const o=document.createElement("div");o.className="appointment-item";const l=a.status==="Cancelled"?"status-cancelled":"status-active",r=a.status==="Cancelled";o.innerHTML=`
      <div class="appointment-header">
        <div class="details">
          <h4><i data-lucide="stethoscope" style="width: 18px; height: 18px;"></i> ${a.doctor.name}</h4>
          <p>${a.department} | ${a.date} at ${a.doctor.time}</p>
        </div>
        <div style="text-align: right;">
          <span class="status-badge ${l}">${a.status||"Active"}</span>
          <div style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">
            Token: <strong style="color: var(--primary);">${a.token}</strong>
          </div>
        </div>
      </div>
      <div class="appointment-actions">
        <button class="action-btn btn-view" onclick="window.viewAppointment('${a.id}')"><i data-lucide="eye" style="width: 16px; height: 16px;"></i> View</button>
        <button class="action-btn btn-download" onclick="window.downloadAppointmentPDF('${a.id}')"><i data-lucide="download" style="width: 16px; height: 16px;"></i> PDF</button>
        <button class="action-btn btn-cancel" onclick="window.cancelAppointment('${a.id}')" ${r?"disabled":""}><i data-lucide="x-circle" style="width: 16px; height: 16px;"></i> Cancel</button>
        <button class="action-btn btn-delete" onclick="window.deleteAppointment('${a.id}')"><i data-lucide="trash-2" style="width: 16px; height: 16px;"></i> Delete</button>
      </div>
    `,e.appendChild(o)}),window.lucide&&window.lucide.createIcons()};window.getAppointmentById=function(t){return d.find(n=>n.id==t)};window.downloadAppointmentPDF=function(t){const n=getAppointmentById(t);n&&(D(n),showToast("PDF downloaded successfully","success"))};window.closeConfirmModal=function(){document.getElementById("confirm-modal").classList.remove("active"),w(!1)};window.showConfirmModal=function(t,n,e,i,a,o){document.getElementById("confirm-title").innerText=t,document.getElementById("confirm-message").innerText=n;const l=document.getElementById("confirm-icon");l.innerHTML=`<i data-lucide="${e}" style="width: 48px; height: 48px; margin: 0 auto;"></i>`,l.style.color=a;const r=document.getElementById("confirm-action-btn");r.innerText=i,r.style.backgroundColor=a,r.style.borderColor=a,r.onclick=()=>{closeConfirmModal(),o()},document.getElementById("confirm-modal").classList.add("active"),w(!0),window.lucide&&window.lucide.createIcons()};window.cancelAppointment=function(t){showConfirmModal("Cancel Appointment","Are you sure you want to cancel this appointment? This action cannot be undone.","x-circle","Yes, Cancel It","#c2410c",async()=>{try{await c("UPDATE appointments SET status = ? WHERE id = ?",["Cancelled",t]),showToast("Appointment cancelled successfully","info"),window.currentUser&&h(window.currentUser.uid)}catch(n){console.error("Error cancelling appointment:",n),showToast("Failed to cancel appointment","error")}})};window.deleteAppointment=function(t){showConfirmModal("Delete Record","Are you sure you want to permanently delete this record? This will remove it from your history.","trash-2","Yes, Delete It","#b91c1c",async()=>{try{await c("DELETE FROM appointments WHERE id = ?",[t]),showToast("Appointment deleted successfully","success"),window.currentUser&&h(window.currentUser.uid)}catch(n){console.error("Error deleting appointment:",n),showToast("Failed to delete appointment","error")}})};window.viewAppointment=function(t){console.log("Viewing appointment:",t);const n=getAppointmentById(t);if(!n){console.error("Appointment not found for ID:",t),showToast("Error: Appointment details not found","error");return}const e=n.status==="Cancelled"?"status-cancelled":"status-active";document.getElementById("modal-details").innerHTML=`
    <div class="ticket" style="margin: 0 auto; box-shadow: none; border: none;">
      <div class="ticket-header" style="border-radius: var(--radius-xl) var(--radius-xl) 0 0;">
        <h3>ESA HOSPITAL</h3>
        <p>Appointment Details</p>
      </div>
      <div class="ticket-divider"></div>
      <div class="ticket-body" style="padding: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
          <h4 style="margin: 0; color: var(--primary); font-size: 1.1rem;">Status:</h4>
          <span class="status-badge ${e}">${n.status||"Active"}</span>
        </div>
        <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: left; border: 1px solid var(--border-color);">
          <h4 style="font-size: 0.85rem; color: var(--primary); margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.25rem;">PATIENT INFORMATION</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
            <div>
              <span class="ticket-label">Name</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${n.patient.name}</span>
            </div>
            <div>
              <span class="ticket-label">Age/Gender</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${n.patient.age} / ${n.patient.gender}</span>
            </div>
            <div style="grid-column: 1 / -1;">
              <span class="ticket-label">Phone</span>
              <span class="ticket-value" style="font-size: 0.95rem;">${n.patient.phone}</span>
            </div>
          </div>
        </div>
        <div style="text-align: left;">
          <h4 style="font-size: 0.85rem; color: var(--primary); margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.25rem;">APPOINTMENT DETAILS</h4>
          <div class="ticket-row">
            <span class="ticket-label">Department</span>
            <span class="ticket-value">${n.department}</span>
          </div>
          <div class="ticket-row">
            <span class="ticket-label">Consulting Doctor</span>
            <span class="ticket-value">${n.doctor.name}</span>
          </div>
          <div class="ticket-row">
            <span class="ticket-label">Date & Time</span>
            <span class="ticket-value">${n.date} | ${n.doctor.time}</span>
          </div>
        </div>
        <div class="ticket-token">
          <span class="ticket-label" style="text-align: center;">Token Number</span>
          <div class="ticket-value">${n.token}</div>
          <div style="margin-top: 0.5rem; font-family: 'Libre Barcode 39', monospace; font-size: 3.5rem; line-height: 1; color: var(--primary); font-weight: normal;">*${n.token}*</div>
        </div>
      </div>
    </div>
  `,document.getElementById("view-modal").classList.add("active"),w(!0),window.lucide&&window.lucide.createIcons()};window.closeModal=function(){document.getElementById("view-modal").classList.remove("active"),w(!1)};document.querySelectorAll(".modal-overlay").forEach(t=>{t.addEventListener("click",n=>{n.target===t&&(t.id==="view-modal"&&window.closeModal(),t.id==="confirm-modal"&&window.closeConfirmModal())})});setInterval(()=>{document.getElementById("page-doctors").classList.contains("active")&&s&&s.department&&window.renderDoctors(s.department,!0)},3e3);
