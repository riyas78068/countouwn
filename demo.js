var days=document.getElementById("day")
var hours=document.getElementById("hour")
var miniets=document.getElementById("min")
var seconds=document.getElementById("sec")

var y=document.getElementById("")




function update(){
var currenttime=new Date().getFullYear();
var newyear=new Date(`january 1 ${currenttime+1} 00:00:00`);
var curdate=new Date();

var diff=newyear-curdate;
var d=Math.floor(diff/1000/60/60/24);
var h=Math.floor(diff/1000/60/60)%24;
var m=Math.floor(diff/1000/60)%60;
var s=Math.floor(diff/1000)%60;

console.log(d+" "+h+" "+m+" "+s)

days.innerHTML=d<10?"0"+d:d;
hours.innerHTML=h<10?"0"+h:h;
miniets.innerHTML=m<10?"0"+m:m;
seconds.innerHTML=s<10?"0"+s:s;



}
setInterval(update,1000)



