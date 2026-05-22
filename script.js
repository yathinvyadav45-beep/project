// Preview image before upload

function previewImage(){

let file=document.getElementById("image").files[0];

let reader=new FileReader();

reader.onload=function(){

document.getElementById("preview").src=reader.result;

}

reader.readAsDataURL(file);

}


// Save waste report

const form=document.getElementById("wasteForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let location=document.getElementById("location").value;
let type=document.getElementById("type").value;

let report={
name:name,
location:location,
type:type,
status:"Pending"
};

let reports=JSON.parse(localStorage.getItem("reports"))||[];

reports.push(report);

localStorage.setItem("reports",JSON.stringify(reports));

alert("Waste reported successfully!");

form.reset();

});

}


// Display reports on map page

const reportList=document.getElementById("reportList");

if(reportList){

let reports=JSON.parse(localStorage.getItem("reports"))||[];

reports.forEach(function(r){

let li=document.createElement("li");

li.innerHTML=
"Name: "+r.name+"<br>"+
"Location: "+r.location+"<br>"+
"Waste Type: "+r.type+"<br>"+
"Status: "+r.status+"<hr>";

reportList.appendChild(li);

});

}