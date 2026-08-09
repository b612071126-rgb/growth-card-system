const app =
document.getElementById("app");



cards.forEach(card=>{


const box=document.createElement("div");


box.className="card";



box.innerHTML=`

<div class="front">

<div class="icon">
${card.icon}
</div>


<h2>
${card.title}
</h2>


<p>
${card.front}
</p>


</div>



<div class="back">

<h3>
行动SOP
</h3>


${card.back.map(
item=>`<p>✅ ${item}</p>`
).join("")}



</div>

`;



box.onclick=()=>{

box.classList.toggle("flip");

};



app.appendChild(box);


});