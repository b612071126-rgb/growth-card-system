const categories=[

{
icon:"🧠",
title:"情绪管理"
},


{
icon:"⚡",
title:"行动力"
},


{
icon:"📚",
title:"学习成长"
},


{
icon:"🛤️",
title:"人生方向"
}

];



const box=document.getElementById("categories");



categories.forEach((item,index)=>{


const div=document.createElement("div");


div.className="category card"+index;


div.innerHTML=`

<div class="icon">
${item.icon}
</div>


<div class="title">
${item.title}
</div>

`;


box.appendChild(div);


});