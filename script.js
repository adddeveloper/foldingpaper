var current = 0;
var prev = document.getElementById("prev");
var next = document.getElementById("next");
var size = document.getElementById("size");
var visuals = document.querySelector("#visuals");

function update(){
    size.innerHTML = data[current]["text"] + ` Your paper is ${data[current]["size"]} thick.`;
    visuals.src = `/img/${current+1}.png`;
}
update()

prev.addEventListener("click", ()=>{
    if(current > 0){
        current--;
        update()
    }
})

next.addEventListener("click", ()=>{
    if(current < data.length-1){
        current++;
        update()
    }
})