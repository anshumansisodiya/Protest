function scrollToForm(){
document.querySelector(".form").scrollIntoView({
behavior:"smooth"
});
}

function publish(){

let name=document.getElementById("name").value;
let title=document.getElementById("title").value;
let topic=document.getElementById("topic").value;
let content=document.getElementById("content").value;

if(!title || !content){
alert("Please complete the form.");
return;
}

let card=document.createElement("div");

card.className="card";

card.innerHTML=`
<h2>${title}</h2>
<p><b>By:</b> ${name || "Anonymous"}</p>
<p><b>Topic:</b> ${topic}</p>
<br>
<p>${content}</p>

<div class="like">
<button onclick="vote(this)">👍 <span>0</span></button>
<button onclick="vote(this)">👎 <span>0</span></button>
</div>
`;

document.getElementById("feed").prepend(card);

document.getElementById("name").value="";
document.getElementById("title").value="";
document.getElementById("content").value="";
}

function vote(btn){
let span=btn.querySelector("span");
span.textContent=parseInt(span.textContent)+1;
}