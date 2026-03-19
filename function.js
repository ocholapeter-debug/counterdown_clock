 const endDate="10 December 2026 10:00 PM"
// document.getElementById("end-date").innerText  =   endDate;
 
 const inputs = document.querySelectorAll("input")



/* console.log(endDate);
 const now=`7 february 2026 10:00 PM`
 const end=endDate
 console.log(now);
Date(now);
 console.log(Date());
 const time= new Date(end);
 console.log(time);
 const diff = time-Date();
 //console.log(diff);


 function clock(){
    const fit= console.log(Date());
     const time= new Date(end);
     const diff= time-fit;



 }
 clock();*/

 function clock(){
    const end= new Date(endDate)
    const now = new Date()
    console.log(end)
    console.log (now)
    const diff =(end -now)/1000
    console.log(diff)
   /* console.log(Math.floor(diff/3600/24))
     console.log(Math.floor(diff/3600)%24)
      console.log(Math.floor(diff/60)%60)
       console.log(Math.floor(diff)%60)*/
       if (diff < 0) return;
       inputs[0].value=Math.floor(diff/3600/24)
       inputs[1].value= Math.floor(diff/3600)%24
       inputs[2].value=Math.floor(diff/60)%60
       inputs[3].value=Math.floor(diff)%60


 }
 clock();
  setInterval(() => {
    clock()
  },  10);



