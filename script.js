// ==========================
// PAGE LOADED
// ==========================

console.log("Government Services Portal Loaded");

// ==========================
// SEARCH FUNCTION
// ==========================

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

// Create "No Results" message
const noResults = document.createElement("h2");

noResults.innerText = "❌ No matching service found.";
noResults.style.textAlign = "center";
noResults.style.margin = "40px";
noResults.style.color = "#d32f2f";
noResults.style.display = "none";

document.body.appendChild(noResults);

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let found = 0;

    cards.forEach(function(card){

        let text = card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display = "block";
            found++;

        }else{

            card.style.display = "none";

        }

    });

    if(found===0){

        noResults.style.display="block";

    }else{

        noResults.style.display="none";

    }

});

// ==========================
// CARD HOVER EFFECT
// ==========================

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform = "translateY(-8px) scale(1.02)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform = "translateY(0px) scale(1)";

    });

});

// ==========================
// PAGE LOAD ANIMATION
// ==========================

window.addEventListener("load", function(){

    cards.forEach(function(card,index){

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(function(){

            card.style.transition = "0.5s";
            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";

        }, index * 100);

    });

});