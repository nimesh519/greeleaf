function login(){
let user=document.getElementById("username").value
let pass=document.getElementById("password").value
if(user=="admin" && pass=="1234"){
window.location="dashboard.html"
}else{
alert("Invalid Login")
}
}

function initMap(){
var map=new google.maps.Map(document.getElementById("map"),{
zoom:5,
center:{lat:20.5937,lng:78.9629}
})
var locations=[
{lat:19.0760,lng:72.8777},
{lat:28.7041,lng:77.1025},
{lat:13.0827,lng:80.2707}
]
locations.forEach(function(loc){
new google.maps.Marker({
position:loc,
map:map
})
})
}

function filterReports(){
alert("Filter applied")
}