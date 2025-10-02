

function colorChanger(){

  let col = ["red", "blue", "green"];

  let i = Math.floor(Math.random() * col.length);

  document.getElementById("txtColor").style.color = col[i];

  document.body.style.backgroundColor = col[i];



}