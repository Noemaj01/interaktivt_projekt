const btns = document.querySelectorAll(".stage .btn");
const stages = document.querySelectorAll(".stage");
const main = document.querySelector("main");


// funktion der opdatere ui
const buildStage = (h2Text, pText, btnsText, imagePath, fa) => {
    console.log("build")
    let prevStage = document.querySelectorAll(".stage");
    for (stage of prevStage) {
        stage.classList.remove("active");
    }
    const section = document.createElement("section");
    section.classList.add("stage");
    section.classList.add("active");
    const h2 = document.createElement("h2");
    h2.textContent = h2Text;

    const p = document.createElement("p");
    p.textContent = pText;
    section.append(h2);
    section.append(p);
    if(btnsText != undefined) {
        btnsText.forEach(text => {
            const button = document.createElement("button")
            button.textContent = text;
            button.classList.add("btn");
            button.addEventListener("click",nextStage);
            section.append(button);
        }
           )}
           main.append(section);
} 

// funktion der afgør hvad der skal ske
const nextStage = (e) => {
    console.log(e.target.textContent);
    let h2Text, pText, btnsText, imagePath, fa;
    switch(e.target.textContent) {
            case "Opret konto": 
            console.log("start button was clicked");
            //stages[0].classList.remove("active");
            //stages[1].classList.add("active");
            h2Text = "Opret kodeord";
            pText = "For at oprette en konto skal du have et stærkt kodeord";
            btnsText = ["1234", "Ghj@llG_64K81", "Dragon_king42"];

            break;
            case "1234":

            h2Text = "";
            pText = "Lorem Ipsum";
            btnsText = ["well done"];

            break;
            case "well done":
           
            h2Text = "well done";
            pText = "Lorem Ipsum";
            btnsText = ["prøv igen"];

            break;

            case "option 2":
       
            h2Text = "option 2";
            pText = "Lorem Ipsum";
            btnsText = ["naah"];

            case "option 3":
            
            h2Text = "option 3"; //hvor du er
            pText = "Lorem Ipsum";
            btnsText = ["naah"]; //hvor du ender 
            break;

            case "naah":
             h2Text = "naah";
            pText = "Lorem Ipsum";
            btnsText = ["prøv igen"];
            
            break;

            case "well done":
             h2Text = "well done";
            pText = "Lorem Ipsum";
            btnsText = ["prøv igen"];
            reak;
            
            case "prøv igen":
             h2Text = "branching scenario";
            pText = "Lorem Ipsum";
            btnsText = ["start"];

        default: console.log("Error"); 
    }
    buildStage(h2Text, pText, btnsText, imagePath, fa);
    
}

for (btn of btns) {
    btn.addEventListener("click", nextStage);
} 