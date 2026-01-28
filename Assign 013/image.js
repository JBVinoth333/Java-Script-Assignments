let a=null;
startApp();
function startApp() {
    // -------------------------start------------------>
    let startArr = ["myBoss.png", "myBoss2.jpg", "myBoss3.jpg", "myBoss4.jpg", "myBoss5.jpg", "myBoss6a.jpg"];

    for (let i = 0; i < startArr.length; i++) {


        let box = document.createElement("div");
        box.setAttribute("class", "gallery_box");

        let imageCell = document.createElement("img");
        imageCell.setAttribute("src", startArr[i]);
        imageCell.setAttribute("alt", "Refresh again!");
        imageCell.setAttribute("class", "dream");

        let optionDiv = document.createElement("div");
        optionDiv.setAttribute("class", "options");

        let delete_btn = document.createElement("button");
        delete_btn.setAttribute("type", "button");
        delete_btn.setAttribute("class", "deleteBtn _Image");
        delete_btn.innerText = "Delete";
        delete_btn.addEventListener("click", function () {
            box.remove();
        })
        let replace_btn = document.createElement("button");
        replace_btn.setAttribute("type", "button");
        replace_btn.setAttribute("class", "replaceBtn _Image");
        replace_btn.innerText = "Replace";
        replace_btn.addEventListener("click",function(e){
          let picDiv=e.target.closest(".gallery_box").querySelector("img");
            replaceShow.style.display="flex";
            a=picDiv;
        });
    
        let replaceOk=document.getElementById("okForReplace");
        replaceOk.addEventListener("click",fun);

function fun(){
    console.log(a);
     let replace_url=document.getElementById("replaceInput").value;
     a.setAttribute("src",replace_url);
      replaceShow.style.display="none";
}
        let clone_btn = document.createElement("button");
        clone_btn.setAttribute("type", "button");
        clone_btn.setAttribute("class", "cloneBtn _Image");
        clone_btn.innerText = "Clone";
        clone_btn.addEventListener("click", function () {
            let clone = box.cloneNode(true);
            box.after(clone);
        });

        let highlight_btn = document.createElement("button");
        highlight_btn.setAttribute("type", "button");
        highlight_btn.setAttribute("class", "highlightBtn _Image");
        highlight_btn.innerText = "Highlight";
        highlight_btn.addEventListener("click", function () {
            imageCell.classList.toggle("lightHigh");
        })

        box.appendChild(imageCell);
        box.appendChild(optionDiv);
        optionDiv.appendChild(delete_btn);
        optionDiv.appendChild(replace_btn);
        optionDiv.appendChild(clone_btn);
        optionDiv.appendChild(highlight_btn);

        document.getElementById("gallery").appendChild(box);



    };
    let newImageBtn = document.getElementById("newImage");
    newImageBtn.addEventListener("click", createNew);


    function createNew() {
        let userImageUrl = document.getElementById("userInput").value;
        console.log(userImageUrl);

        let box = document.createElement("div");
        box.setAttribute("class", "gallery_box");

        let imageCell = document.createElement("img");
        imageCell.setAttribute("src", userImageUrl);
        imageCell.setAttribute("alt", "Refresh again!");
        imageCell.setAttribute("class", "dream");

        let optionDiv = document.createElement("div");
        optionDiv.setAttribute("class", "options");

        let delete_btn = document.createElement("button");
        delete_btn.setAttribute("type", "button");
        delete_btn.setAttribute("class", "deleteBtn _Image");
        delete_btn.innerText = "Delete";
        delete_btn.addEventListener("click", function () {
            box.remove();
        })

        let replace_btn = document.createElement("button");
        replace_btn.setAttribute("type", "button");
        replace_btn.setAttribute("class", "replaceBtn _Image");
        replace_btn.innerText = "Replace";
        replace_btn.addEventListener("click",function(e){
            let picDiv=e.target.closest(".gallery_box");
            replaceShow.style.display="flex";
        });
        let replaceOk=document.getElementById("okForReplace");
        replaceOk.addEventListener("click",function(){
            let replace_url=document.getElementById("replaceInput").value;
            imageCell.setAttribute("src",replace_url);
            replaceShow.style.display="none";
        })

        let clone_btn = document.createElement("button");
        clone_btn.setAttribute("type", "button");
        clone_btn.setAttribute("class", "cloneBtn _Image");
        clone_btn.innerText = "Clone";
        clone_btn.addEventListener("click", function () {
            let clone = box.cloneNode(true);
            box.after(clone);
        });

        let highlight_btn = document.createElement("button");
        highlight_btn.setAttribute("type", "button");
        highlight_btn.setAttribute("class", "highlightBtn _Image");
        highlight_btn.innerText = "Highlight";
        highlight_btn.addEventListener("click", function () {
            imageCell.classList.toggle("lightHigh");
        })

        box.appendChild(imageCell);
        box.appendChild(optionDiv);
        optionDiv.appendChild(delete_btn);
        optionDiv.appendChild(replace_btn);
        optionDiv.appendChild(clone_btn);
        optionDiv.appendChild(highlight_btn);

        document.getElementById("gallery").appendChild(box);
    };
};
