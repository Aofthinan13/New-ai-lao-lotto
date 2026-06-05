function analyze(){

const data =
document.getElementById("history")
.value
.trim()
.split("\n");

document.getElementById("result")
.innerHTML =

`
<h2>จำนวนงวด</h2>
${data.length}
`;

}
