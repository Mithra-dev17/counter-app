let count=0;
let countEl= document.getElementById("count-el");
function increment()
{
    console.log("clicked");
    count=count+1;
    countEl.innerText=count;
}

let Entries=document.getElementById("ENtries");
function save()
{
     let entries=count+" - ";
    Entries.textContent+=entries;
    countEl.innerText=0;
    count=0;
}

