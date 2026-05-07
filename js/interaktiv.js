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
    const h1 = document.createElement("h1");
    h1.textContent = h2Text;

    const p = document.createElement("p");
    p.textContent = pText;
    section.append(h1);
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
            h2Text = "Opret konto";
            pText = "For at oprette en konto skal du have et stærkt kodeord";
            btnsText = ["1234", "Ghj@llG_64K81", "Dr@gon_king"];
            break;

            case "Log ind":
            h2Text = "Hmmm";
            pText = "Du har ikke en konto på dette fora endu.";
            btnsText = ["Prøv igen"]; 
            break;
           

            //tilbage til start hvis man har været ét scenarie i gennem
            case "Prøv igen": //hvor du er
            h2Text = "Region-Nordjylland-Elevfora";
            pText = "Velkommen til det største uddannalsescomminity i det nordlige Jylland.";
            btnsText = ["Opret konto", "Log ind"]; //hvor du ender 
            break;
           
            //Det dårlige kodeord
            case "1234":
            h2Text = "Hov :(";
            pText = "Der er gået 3 dage og du forsøger at logge på din konto. Du får en fejlmelding om at kodeordet er forkert. Nogen har gættet dit kodeord, åbnet din konto og har nu lukket dig ude.";
            btnsText = ["Prøv igen"];
            break;

            //Det ok kodeord
            case "Dr@gon_king":
            h2Text = "Vil du tilføje 2-trins-bekræftelse?";
            pText = "Vi anbefalder du tilføjer et ekstra lag beskyttelse til din konto. Med 2-trins-bekræftelse får du en SMS hver gang nogen forsøger at logge på din konto";
            btnsText = ["Tilføj 2-trins-bekræftelse", "Tilføj ikke ekstra beskyttelse"];
            break;

            //Det stærke kodeord
            case "Ghj@llG_64K81":
            h2Text = "Vil du tilføje 2-trins-bekræftelse?";
            pText = "Vi anbefalder du tilføjer et ekstra lag beskyttelse til din konto. Med 2-trins-bekræftelse får du en SMS hver gang nogen forsøger at logge på din konto";
            btnsText = ["Tilføj 2-trins-bekræftelse", "Spring over"];
            break;

            //Den gode slutning
            case "Tilføj 2-trins-bekræftelse":
            h2Text = "Du var godt sikret!"; 
            pText = "2 dage efter du opretter din konto får du en SMS. Der er nogen som forsøgte at logge på din konto. Heldigvis valgte du et stærkt kodeord og du havde et ekstra lag af beskyttelse. Din konto og dine data er i sikkerhed :)";
            btnsText = ["Prøv igen"]; 
            break;

            //Dårlige slutning 1
            case "Spring over":
            h2Text = "Hovsa :(";
            pText = "Der er gået 6 måneder og du modtager en mail RNE. Du informere om et større leak af data hvilket inkludere flere hunrede brugeres mails samt kodeord. Du skynder dig ind for at ændre dit kodeord men skaden er sket. Selvom dit kodeord var stærkt så var der ikke et ekstra lag beskyttelse. Din konto, samt dine data er gået tabt.";
            btnsText = ["Prøv igen"];
            break;

            //Den falske mail
            case "Tilføj ikke ekstra beskyttelse":
            h2Text = "WOOOOO!!!";
            pText = "Du har fået en mail fra Kurt-Admin@yahoo-inc.com. Han skriver, at RNE har udvalgt dig til vinder af deres årlige konkurrence! Du har vundet en sprit ny macbook. Alt der kreves fra din side af er, at du klikker på et vedhæftet link, hvor du skal udfylde en formular med din adresse og e-mail";
            btnsText = ["Klik på linket", "Ignorer mailen"];
            break;

            //Dårlig slutning 2
            case "Klik på linket":
            h2Text = "ÆV :/";
            pText = "Du modtog aldrig en ny macbook og din pc er de sidste par dage bleven ret langsom. Det er også gået op for dig at selvom mailen påstod at være fra RNE, så sluttede mailadressen med yahoo-inc.com. Du er bleven inficeret med ad-ware og nu ligger dine personlige data i hænderne på en fremmed";
            btnsText = ["Prøv igen"];
            break;

            //God slutning 2
            case "Ignorer mailen":
            h2Text = "Det var tæt på";
            pText = "På forsiden af RNE's officielle hjemmeside kan du et par dage senere læse, at der er falske mails i omløb. En eller flere individer har udgivet sig for, at være fra RNE og påstod medlemmer havde vundet en gratis macbook. Du ånder lettet op og er glad for, at du ikke faldt for den falske mail";
            btnsText = ["Prøv igen"];
            break;
        

        default: console.log("Error"); 
    }
    buildStage(h2Text, pText, btnsText, imagePath, fa);
    
}

for (btn of btns) {
    btn.addEventListener("click", nextStage);
} 