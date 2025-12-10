function replaceAll(){
    let text = document.getElementById("string1").value;
    console.log(text);

        //apply logic whitespace replacement
        let newText = text.replaceAll(" ", "");
        console.log(newText);
        document.getElementById("txtResult").innerHTML = newText;
}

function countCharacters(){
    let countText = document.getElementById("word1").value;
    console.log(countText);

    let charCount = countText.trim().length;
    console.log(charCount);
    document.getElementById("charResult").innerHTML = charCount;
}
/*
Author: Alyssa Argoncillo
Description: This is the script file that will apply the logic for FA3 MP1 and MP2.
Date: June 2024
*/