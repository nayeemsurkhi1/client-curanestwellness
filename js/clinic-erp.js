(() => {
"use strict";
const KEY="curanestClinicErpDemo";
const USER_KEY="curanestClinicErpUsers";
const demoPatients=[
{id:"CN-1001",name:"Aarav Sharma",phone:"+91 90000 00001",dob:"1988-04-12",gender:"Male",emergency:"Demo contact 90000 00101",status:"Active",lastVisit:"2026-11-26",address:"Indiranagar, Bengaluru",notes:"Sample: nutrition consultation requested."},
{id:"CN-1002",name:"Aisha Khan",phone:"+91 90000 00002",dob:"1992-09-03",gender:"Female",emergency:"Demo contact 90000 00102",status:"Follow-up",lastVisit:"2026-11-25",address:"RT Nagar, Bengaluru",notes:"Sample: follow-up appointment."},
{id:"CN-1003",name:"Rohan Iyer",phone:"+91 90000 00003",dob:"1979-01-22",gender:"Male",emergency:"",status:"Active",lastVisit:"2026-11-22",address:"Hebbal, Bengaluru",notes:"Sample: general wellness discussion."},
{id:"CN-1004",name:"Sara Thomas",phone:"+91 90000 00004",dob:"1995-06-15",gender:"Female",emergency:"",status:"Inactive",lastVisit:"2026-10-18",address:"Yelahanka, Bengaluru",notes:"Sample record only."},
{id:"CN-1005",name:"Imran Ali",phone:"+91 90000 00005",dob:"1985-12-09",gender:"Male",emergency:"Demo contact 90000 00105",status:"Follow-up",lastVisit:"2026-11-27",address:"Jayanagar, Bengaluru",notes:"Sample: appointment follow-up."},
{id:"CN-1006",name:"Meera Nair",phone:"+91 90000 00006",dob:"2000-03-28",gender:"Female",emergency:"",status:"Active",lastVisit:"2026-11-28",address:"Malleshwaram, Bengaluru",notes:"Sample: lifestyle consultation."}
];
const demoAppointments=[
{date:"2026-11-29",time:"10:00 AM",patient:"Aisha Khan",service:"Nutrition guidance",practitioner:"Dr. Demo",status:"Confirmed"},
{date:"2026-11-29",time:"11:30 AM",patient:"Imran Ali",service:"Acupuncture",practitioner:"Dr. Demo",status:"Confirmed"},
{date:"2026-11-29",time:"02:00 PM",patient:"Meera Nair",service:"Wellness consultation",practitioner:"Ms. Sample",status:"Pending"}
];
const demoBills=[
{invoice:"INV-DEMO-001",patient:"Aarav Sharma",service:"Nutrition guidance",amount:499,paid:true},
{invoice:"INV-DEMO-002",patient:"Aisha Khan",service:"Follow-up consultation",amount:499,paid:false},
{invoice:"INV-DEMO-003",patient:"Imran Ali",service:"Acupuncture session",amount:799,paid:true},
{invoice:"INV-DEMO-004",patient:"Meera Nair",service:"Wellness consultation",amount:499,paid:false}
];
const $=id=>document.getElementById(id);
let data=load();
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return x&&Array.isArray(x.patients)?x:{patients:demoPatients,appointments:demoAppointments,bills:demoBills};}catch{return{patients:demoPatients,appointments:demoAppointments,bills:demoBills};}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN");}
const defaultUsers=[
{username:"superadmin",role:"Super Admin",active:true,locked:true},
{username:"clinicadmin",role:"Clinic Admin",active:true},
{username:"doctor1",role:"Practitioner",active:true},
{username:"reception1",role:"Receptionist",active:true},
{username:"editor1",role:"Website Editor",active:true}
];
let users=loadUsers();
function loadUsers(){try{const x=JSON.parse(localStorage.getItem(USER_KEY));return Array.isArray(x)?x:defaultUsers;}catch{return defaultUsers;}}
function saveUsers(){localStorage.setItem(USER_KEY,JSON.stringify(users));}
function renderUsers(){
 const q=$("userSearch").value.toLowerCase();
 const list=users.filter(u=>(u.username+" "+u.role).toLowerCase().includes(q));
 $("userRows").innerHTML=list.map(u=>'<tr><td><strong>'+esc(u.username)+'</strong></td><td>'+esc(u.role)+'</td><td><span class="pill '+(u.active?"":"pending")+'">'+(u.active?"Active":"Inactive")+'</span></td><td><button class="action" data-user-edit="'+esc(u.username)+'">Edit</button><button class="action" data-user-toggle="'+esc(u.username)+'">'+(u.active?"Deactivate":"Activate")+'</button></td></tr>').join("")||'<tr><td colspan="4" class="status-empty">No demo accounts found.</td></tr>';
}
function openUser(user){
 const f=$("userForm");f.reset();f.elements.username.value=user?.username||"";f.elements.username.readOnly=!!user;f.elements.role.value=user?.role||"Receptionist";f.elements.password.required=!user;$("userDialogTitle").textContent=user?"Edit user":"Add user";$("userDialog").showModal();
}
function render(){
$("patientCount").textContent=data.patients.length;
renderUsers();
$("appointmentCount").textContent=data.appointments.length;
$("pendingCount").textContent=data.bills.filter(x=>!x.paid).length;
$("collected").textContent=money(data.bills.filter(x=>x.paid).reduce((s,x)=>s+Number(x.amount),0));
const q=$("patientSearch").value.toLowerCase(),f=$("statusFilter").value;
const rows=data.patients.filter(p=>(!f||p.status===f)&&[p.id,p.name,p.phone].some(v=>String(v).toLowerCase().includes(q)));
$("patientRows").innerHTML=rows.length?rows.map(p=>'<tr><td><strong>'+esc(p.id)+'</strong></td><td><strong>'+esc(p.name)+'</strong><small>'+esc(p.gender)+' · '+esc(p.dob||"DOB not set")+'</small></td><td>'+esc(p.phone)+'</td><td>'+esc(p.lastVisit||"—")+'</td><td><span class="pill">'+esc(p.status)+'</span></td><td><button class="action" data-edit="'+esc(p.id)+'">Edit</button><button class="action danger" data-delete="'+esc(p.id)+'">Delete</button></td></tr>').join(""):'<tr><td colspan="6" class="status-empty">No matching sample patients.</td></tr>';
$("appointmentRows").innerHTML=data.appointments.map(a=>'<tr><td>'+esc(a.date)+'</td><td>'+esc(a.time)+'</td><td>'+esc(a.patient)+'</td><td>'+esc(a.service)+'</td><td>'+esc(a.practitioner)+'</td><td><span class="pill">'+esc(a.status)+'</span></td></tr>').join("");
$("billingRows").innerHTML=data.bills.map(b=>'<tr><td>'+esc(b.invoice)+'</td><td>'+esc(b.patient)+'</td><td>'+esc(b.service)+'</td><td>'+money(b.amount)+'</td><td><span class="pill '+(b.paid?"":"pending")+'">'+(b.paid?"Paid":"Pending")+'</span></td></tr>').join("");
}
function openPatient(p){const form=$("patientForm");form.reset();form.elements.id.value=p?.id||"";["name","phone","dob","gender","emergency","status","address","notes"].forEach(k=>form.elements[k].value=p?.[k]|| (k==="status"?"Active":k==="gender"?"Not specified":""));$("dialogTitle").textContent=p?"Edit patient":"Add patient";$("patientDialog").showModal();}
$("loginForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const demoLogins={"superadmin":{password:"ClinicDemo@2026",role:"Super Admin"},"clinicadmin":{password:"ClinicAdmin@2026",role:"Clinic Admin"},"doctor1":{password:"DoctorDemo@2026",role:"Practitioner"},"reception1":{password:"ReceptionDemo@2026",role:"Receptionist"},"editor1":{password:"EditorDemo@2026",role:"Website Editor"}};const account=demoLogins[f.elements.username.value.trim()];if(account&&f.elements.password.value===account.password){$("login").hidden=true;$("app").hidden=false;$("logout").hidden=false;sessionStorage.setItem("curanestErpDemo","1");sessionStorage.setItem("curanestErpRole",account.role);render();renderUsers();}else $("loginError").textContent="Demo credentials do not match. See the Demo login credentials list in Staff & roles.";});
$("logout").addEventListener("click",()=>{sessionStorage.removeItem("curanestErpDemo");$("app").hidden=true;$("login").hidden=false;$("logout").hidden=true;});
$("addPatient").addEventListener("click",()=>openPatient());
$("addUser").addEventListener("click",()=>openUser());
$("userSearch").addEventListener("input",renderUsers);
$("userRows").addEventListener("click",e=>{
 const edit=e.target.closest("[data-user-edit]"),toggle=e.target.closest("[data-user-toggle]");
 if(edit){const u=users.find(x=>x.username===edit.dataset.userEdit);openUser(u);}
 if(toggle){const u=users.find(x=>x.username===toggle.dataset.userToggle);if(u?.locked){alert("The primary Super Admin account cannot be deactivated.");return;}if(u){u.active=!u.active;saveUsers();renderUsers();}}
});
$("userForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget,username=f.elements.username.value.trim();
 const existing=users.find(x=>x.username===username);
 if(!existing&&users.some(x=>x.username.toLowerCase()===username.toLowerCase())){alert("That username already exists.");return;}
 if(!existing&&!f.elements.password.value){alert("Set a temporary demo password.");return;}
 const record=existing||{username,active:true};
 record.role=f.elements.role.value;
 if(f.elements.password.value)record.passwordDemoSet=true;
 if(!existing)users.push(record);
 saveUsers();$("userDialog").close();renderUsers();
});
["closeUserDialog","cancelUserDialog"].forEach(id=>$(id).addEventListener("click",()=>$("userDialog").close()));

$("patientRows").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const p=data.patients.find(x=>x.id===edit.dataset.edit);openPatient(p);}if(del){const p=data.patients.find(x=>x.id===del.dataset.delete);if(p&&confirm("Delete sample patient "+p.name+"?")){data.patients=data.patients.filter(x=>x.id!==p.id);save();render();}}});
$("patientForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const id=f.elements.id.value||"CN-"+(1000+Math.floor(Math.random()*8999));const patient={id,name:f.elements.name.value.trim(),phone:f.elements.phone.value.trim(),dob:f.elements.dob.value,gender:f.elements.gender.value,emergency:f.elements.emergency.value.trim(),status:f.elements.status.value,address:f.elements.address.value.trim(),notes:f.elements.notes.value.trim(),lastVisit:data.patients.find(p=>p.id===id)?.lastVisit||"—"};if(!patient.name||!patient.phone)return;if(data.patients.some(p=>p.phone===patient.phone&&p.id!==id)){alert("A sample patient with this mobile number already exists.");return;}const i=data.patients.findIndex(p=>p.id===id);if(i>=0)data.patients[i]=patient;else data.patients.unshift(patient);save();$("patientDialog").close();render();});
["closeDialog","cancelDialog"].forEach(id=>$(id).addEventListener("click",()=>$("patientDialog").close()));
$("patientSearch").addEventListener("input",render);$("statusFilter").addEventListener("change",render);
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===btn));document.querySelectorAll(".tab-panel").forEach(x=>x.hidden=x.id!==btn.dataset.tab+"Panel");}));
if(sessionStorage.getItem("curanestErpDemo")==="1"){$("login").hidden=true;$("app").hidden=false;$("logout").hidden=false;render();renderUsers();}else $("logout").hidden=true;
})();