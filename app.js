let btn = document.querySelector(".b1");
let ul = document.querySelector("ul");
let inp = document.querySelector(".inp");

document.querySelectorAll(".Delete").forEach(function (delbtn) {
    delbtn.addEventListener("click", function () {
        let par = this.parentElement;
        par.remove();
    });
});

btn.addEventListener("click", function () {
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "Delete";
    delbtn.classList.add("Delete");

    delbtn.addEventListener("click", function () {
        let par = this.parentElement;
        par.remove();
    });

    item.appendChild(delbtn);
    ul.appendChild(item);
    inp.value = "";
});
inp.addEventListener("keypress",function(e){
    if(e.key=="Enter"){
        btn.click();
    }
})