const click=document.getElementById('click');
const get=document.getElementById('get');
const fact=document.getElementById('fact');

async function getfact(){
    click.textContent="Loading...";
    const response=await fetch("https://catfact.ninja/fact");
    const data=await response.json();
    console.log(fact);
    fact.textContent=data.fact;
    click.textContent="";
}
get.addEventListener("click",getfact);