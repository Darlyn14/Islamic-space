/* HIDE MAIN SITE */

document.getElementById("mainSite").style.display="none";

/* LOGIN */

function login(){

const user=document.getElementById("usernameInput").value;
const pass=document.getElementById("passwordInput").value;

let accounts=JSON.parse(localStorage.getItem("accounts")) || [];

let found=accounts.find(acc=>acc.username===user && acc.password===pass);

if(found){

document.getElementById("loginScreen").style.display="none";
document.getElementById("mainSite").style.display="block";

document.getElementById("displayUser").innerText=user+" 🌸";

}else{

document.getElementById("loginError").innerText="❌ Wrong login";

}

}

/* SIGN UP */

function signup(){

const user=document.getElementById("usernameInput").value;
const pass=document.getElementById("passwordInput").value;

if(user==="" || pass===""){
alert("Fill all fields");
return;
}

let accounts=JSON.parse(localStorage.getItem("accounts")) || [];

accounts.push({username:user,password:pass});

localStorage.setItem("accounts",JSON.stringify(accounts));

alert("Account created 🌸");

}

/* LOGOUT */

function logout(){
location.reload();
}

/* DARK MODE */

function toggleDarkMode(){
document.body.classList.toggle("dark");
}

/* CHANGE SECTIONS */

function showSection(section){

document.querySelectorAll(".section").forEach(sec=>{
sec.classList.remove("active");
});

document.getElementById(section).classList.add("active");

}

/* NOTES SYSTEM */

function addNote(){

const text=document.getElementById("newNote").value.trim();

if(text==="") return;

let notes=JSON.parse(localStorage.getItem("notes")) || [];

notes.push(text);

localStorage.setItem("notes",JSON.stringify(notes));

document.getElementById("newNote").value="";

displayNotes();

}

function displayNotes(){

let notes=JSON.parse(localStorage.getItem("notes")) || [];

const list=document.getElementById("notesList");

list.innerHTML="";

notes.forEach((note,index)=>{

const div=document.createElement("div");

div.className="note";

div.innerHTML=`
<p>${note}</p>
<button class="deleteNote" onclick="deleteNote(${index})">🗑 Delete</button>
`;

list.appendChild(div);

});

}

function deleteNote(index){

let notes=JSON.parse(localStorage.getItem("notes")) || [];

notes.splice(index,1);

localStorage.setItem("notes",JSON.stringify(notes));

displayNotes();

}

function clearAllNotes(){

if(confirm("Delete all notes?")){

localStorage.removeItem("notes");

displayNotes();

}

}

/* PROFILE PICTURE */

function changeProfilePic(){
document.getElementById("uploadPic").click();
}

/* PAGE LOAD */

window.onload=function(){

displayNotes();

/* PROFILE */

const savedPic=localStorage.getItem("profilePic");

if(savedPic){
document.getElementById("profilePic").src=savedPic;
}

const uploadInput=document.getElementById("uploadPic");

uploadInput.addEventListener("change",function(){

const file=this.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(e){

document.getElementById("profilePic").src=e.target.result;

localStorage.setItem("profilePic",e.target.result);

};

reader.readAsDataURL(file);

});

/* LOAD SURAH LIST */

loadSurahList();

}

/* RANDOM AYAH */

async function loadAyah(){

const res=await fetch("https://api.alquran.cloud/v1/ayah/random/editions/quran-uthmani,en.asad");

const data=await res.json();

const arabic=data.data[0].text;
const english=data.data[1].text;

document.getElementById("ayahBox").innerHTML=`
<div class="arabic">${arabic}</div>
<p>${english}</p>
`;

}

/* SURAH LIST */

async function loadSurahList(){

const res=await fetch("https://api.alquran.cloud/v1/surah");

const data=await res.json();

const select=document.getElementById("surahSelect");

select.innerHTML="";

data.data.forEach(surah=>{

const option=document.createElement("option");

option.value=surah.number;

option.text=surah.number+" - "+surah.englishName;

select.appendChild(option);

});

}

/* LOAD SURAH */

async function loadSurah(){

const number=document.getElementById("surahSelect").value;

const res=await fetch(`https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.asad`);

const data=await res.json();

const arabic=data.data[0].ayahs;
const english=data.data[1].ayahs;

let html="";

for(let i=0;i<arabic.length;i++){

html+=`
<div class="card">
<div class="arabic">${arabic[i].text}</div>
<p>${english[i].text}</p>
</div>
`;

}

document.getElementById("surahBox").innerHTML=html;

}

/* QUOTES */

function loadQuote(){

const quotes=[
"Allah is the best planner 🌙",
"Indeed with hardship comes ease 💗",
"Trust Allah even when life is confusing ✨",
"Allah knows what is in your heart 🌸"
];

const random=quotes[Math.floor(Math.random()*quotes.length)];

document.getElementById("quoteBox").innerHTML=`<p>${random}</p>`;

}

/* PRAYER TIMES */

async function getPrayerTimes(){

const res=await fetch("https://api.aladhan.com/v1/timingsByCity?city=Davao&country=Philippines");

const data=await res.json();

const t=data.data.timings;

document.getElementById("prayerBox").innerHTML=`
🌅 Fajr: ${t.Fajr}<br>
☀️ Dhuhr: ${t.Dhuhr}<br>
🌤 Asr: ${t.Asr}<br>
🌇 Maghrib: ${t.Maghrib}<br>
🌙 Isha: ${t.Isha}
`;

}