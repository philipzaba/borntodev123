document.getElementById("protein").addEventListener("submit", function (calculate) {
    calculate.preventDefault();

    const weight = Number(document.getElementById("weight").value)
    const exercise = document.getElementById("exercise").value

    let minimum_protein = 0;
    let maximum_protein = 0;

    if (exercise === "often") {
        minimum_protein = 1.8
        maximum_protein = 2.2
    }
    else if (exercise === "moderate") {
        minimum_protein = 1.5
        maximum_protein = 1.8
    }
    else if (exercise === "sometimes") {
        minimum_protein = 1.1
        maximum_protein = 1.4
    }
    else if (exercise === "none") {
        minimum_protein = 0.8
        maximum_protein = 1.0
    }

    const protein1 = weight * minimum_protein
    const protein2 = weight * maximum_protein

    document.getElementById("result").innerHTML = `คุณควรทานโปรตีนให้ได้ ${protein1.toFixed(1)} - ${protein2.toFixed(1)} กรัมต่อวัน`   
        
        
})



