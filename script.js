let images=["image1.jpg, image2.jpg, image3.jpg"];
let index=0;

setInterval(()=> {
    index=(index+1)%images.length;
    document.getElementById("slide").src=images[index];
},2500);

function SayYes(){
    document.getElementById("result").innerHTML="She said YES 💖💖<br>You just made my world Beautiful!";
    createHearts();
}

function createHearts(){
    for(let i=0;i<100;i++){
        let heart=document.createElement("div");
        heart.innerHTML="❤️";
        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style
}