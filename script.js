function updateclock(){
    const now=new Date();
    let hours=now.getHours();
    let min=now.getMinutes();
    let sec=now.getSeconds();
    if(hours<10) hours="0"+hours;
    if(min<10) min="0"+min;
    if(sec<10) sec="0"+sec;
    document.getElementById("clock").innerHTML=hours+":"+min+":"+sec;
      addDate();
}
    updateclock();
 setInterval(updateclock,1000);
 function addDate(){
    const now=new Date();
    let date=now.getDate();
    let month=now.getMonth()+1;
    let year=now.getFullYear();
    if(date<10) date="0"+date;
    if(month<10) month="0"+month;
    document.getElementById("date").innerHTML="DATE:"+date+"/"+month+"/"+year;
   
 }
