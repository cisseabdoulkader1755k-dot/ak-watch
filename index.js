const displayer=document.getElementById('displayer');
const startbtn=document.getElementById('start');
const resetbtn=document.getElementById('reset');
const minuter=document.getElementById('minuter');
const clock=document.getElementById('clock');
const container=document.getElementById('container');
const clockView=document.querySelector('.clock');
const stopWatch=document.querySelector('.stop_watch');
const hourHand=document.querySelector('.hand.hour');
const minuteHand=document.querySelector('.hand.minute');
const secondHand=document.querySelector('.hand.second');

let elapsed_time=0;
let start_time=0;
let isRunning=null;
let clock_on=null;
let Minu_timer=null;
let Clock_timer=null;
let count=0;

//adapt click event to Mobile or Desktop
const eventType = "ontouchstart" in window ? "touchstart" : "click";

const display=(timestamp)=>{

if(!clock_on){
//formatting
    const totalSecondes = Math.trunc(timestamp / 1000);
    const heures = Math.trunc(totalSecondes / 3600);
    const minutes = Math.trunc((totalSecondes % 3600) / 60);
    const secondes = totalSecondes % 60;
//display
    container.innerText=`${String(heures%24).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(secondes).padStart(2,"0")}:${String(timestamp%1000).padStart(4,"0")}`
}
if(clock_on){
   const now=new Date();
   const hours=now.getHours();
   const minutes=now.getMinutes();
   const second=now.getSeconds();

   const hourRotation=(hours%12) * 30 + (minutes/60) * 30;
   const minuteRotation= minutes * 6 + (second/60) * 6;
   const secondRotation=second * 6;
   hourHand.style.transform=`translateX(-50%) rotate(${hourRotation}deg)`;
   minuteHand.style.transform=`translateX(-50%) rotate(${minuteRotation}deg)`;
   secondHand.style.transform=`translateX(-50%) rotate(${secondRotation}deg)`;
}

}


const calculation=()=>{
  if(!clock_on){
    Minu_timer=setInterval(
        ()=>{
            const total=Date.now()-start_time+elapsed_time;
            display(total);
        }
    ,50)
  }
  if(clock_on){
    Clock_timer=setInterval(
        ()=>{
            display();
        }
    ,1000)
  }
 
  
}

startbtn.addEventListener(eventType, function (e) {
  e.preventDefault();
  if(isRunning==null){
        isRunning=true;
        start_time=Date.now();
        isRunning?startbtn.innerText="pause":"continuer";
        calculation();
        // console.log("null");  
        return;
    };
    isRunning=!isRunning;
    // console.log("out");
    
    if(isRunning){
        start_time=Date.now();
        calculation();
       startbtn.innerText="pause";
    //    console.log('running');
       
    };
    if(!isRunning){
        clearInterval(Minu_timer);
        startbtn.innerText="continuer";
        elapsed_time+=Date.now()-start_time;
        // console.log("not-running");
        
    }
});


resetbtn.addEventListener(eventType, function (e) {
  e.preventDefault();
    clearInterval(Minu_timer);
    elapsed_time=0;
    isRunning=false;
    startbtn.innerText="compter";
    display(0);

});


clock.addEventListener(eventType, function (e) {
  e.preventDefault();
  if(!clock_on){
    clock_on=true;
    clearInterval(Minu_timer);
    elapsed_time==0?startbtn.innerText="compter":startbtn.innerText="continuer";
    startbtn.style.display="none";
    resetbtn.style.display="none";
    calculation();
    clockView.style.display="block";
    stopWatch.style.display="none";
    clock.classList.add('activated')
    minuter.classList.remove('activated')
    }
});



minuter.addEventListener(eventType, function (e) {
  e.preventDefault();
  if(clock_on){
    clock_on=false;
    count++;
    clearInterval(Clock_timer);
    startbtn.style.display="flex";
    resetbtn.style.display="flex";
    resetbtn.click();
    clockView.style.display="none";
    stopWatch.style.display="flex";
    minuter.classList.add('activated')
    clock.classList.remove('activated')
    }
});

//activate clock
clock.click()



