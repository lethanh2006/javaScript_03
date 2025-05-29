const inputs = document.getElementById("inp");
const emails = document.getElementById("email");
const sdts = document.getElementById("sdt");
const tables = document.getElementById("table");
const msvs = document.getElementById("msv");

const handlechange = () => {
    var newrow = document.createElement("tr");
    var tdd1 = document.createElement("td");
    var tdd2 = document.createElement("td");
    var tdd3 = document.createElement("td");
    var tdd4 = document.createElement("td");
    

    tdd1.textContent = inputs.value;
    tdd2.textContent = emails.value;
    tdd3.textContent = sdts.value;
    tdd4.textContent = msvs.value;

    tables.appendChild(newrow);
    newrow.appendChild(tdd1);
    newrow.appendChild(tdd2);
    newrow.appendChild(tdd3);
    newrow.appendChild(tdd4);

}
