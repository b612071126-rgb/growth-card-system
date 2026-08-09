const app=document.getElementById("app");


cards.forEach(card=>{


let div=document.createElement("div");


div.className="card";


div.innerHTML=`

<div class="icon">
${card.icon}
</div>


<h3>
${card.title}
</h3>


<p>
${card.front}
</p>

`;


app.appendChild(div);


});