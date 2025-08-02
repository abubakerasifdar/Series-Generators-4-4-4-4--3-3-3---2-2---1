// 45 line of code 35 line is the logical and other 15 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let loopPattern = "";
    let reversePattern = "";
    let doubling = "";
    let finaloutput = "";
    for (let i = 1; i <= input; i++) {
        loopPattern += `${i}  ,`;
    }
    console.log(doubling, "main dubling hon");
    // reversing the array 
    let arrayloopPattern = loopPattern.split(",")
    console.log(arrayloopPattern, "main array hon");
    let len = arrayloopPattern.length - 2;
    console.log(len, "main lenght hon");
    for (j = 0; j <= len; j++) {
        reversePattern += arrayloopPattern[len - j] + ",",
          console.log(reversePattern, "main rever pattern hon. ");
    }
    let arrayreversPattern = reversePattern.split(",");
    let lenreverse = arrayreversPattern.length;
    console.log(arrayreversPattern, "main array reverse pattern hon");
    console.log(lenreverse, "main lenght of reverse pattern hon");
    for (k = 0; k <lenreverse; k++) {
        for(l=0; l<arrayreversPattern[k]; l++){
            doubling += arrayreversPattern[k] + "";
            console.log(doubling, "ya loop wali doblineg ha");
        }
    console.log(doubling," Ya loop sa bahi doubling ha");
       finaloutput += doubling + "<br>"
       doubling = "";
    }
    console.log(reversePattern, "main reverse pattern hon.");
    result = finaloutput
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}