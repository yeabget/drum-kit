const img1=document.getElementById("img1");
const img2=document.getElementById("img2");
const img3=document.getElementById("img3");
const img4=document.getElementById("img4");
const chrashSound=document.getElementById("chrashSound");
const kickSound=document.getElementById("kickSound");
const snareSound=document.getElementById("snareSound");
const tomSound=document.getElementById("tomSound");
let isClicked=false;
img1.addEventListener('click',function(){
    if(!isClicked){
   chrashSound.currentTime = 0; // restart sound
    chrashSound.play();
    isClicked=true;
    }
    else{
        chrashSound.pause();
        isClicked=false;
    }
});
img2.addEventListener("click",function(){
    if(!isClicked){
   kickSound.currentTime=0;
   kickSound.play();
   isClicked=true;
    }
    else{
        kickSound.pause();
         isClicked=false;
    }
});
img3.addEventListener("click",function(){
    if(!isClicked){
   snareSound.currentTime=0;
   snareSound.play();
   isClicked=true;
    }
    else{
        snareSound.pause();
         isClicked=false;
    }
});
img4.addEventListener("click",function(){
    if(!isClicked){
   tomSound.currentTime=0;
   tomSound.play();
   isClicked=true;
    }
    else{
        tomSound.pause();
         isClicked=false;
    }
});
