const inputs = document.getElementById("inp");
const emails = document.getElementById("email");
const sdts = document.getElementById("sdt");
const tables = document.getElementById("table");
const msvs = document.getElementById("msv");
const btnAction = document.getElementById("btnAction");

let check = null;
const handleAction = () => {
    if (btnAction.textContent === "them"){
        addRow();
    } else if (btnAction.textContent === "luu"){
        saveRow();
    }
}

const addRow = () => {
    var newrow = document.createElement("tr");
    var tdd1 = document.createElement("td");
    var tdd2 = document.createElement("td");
    var tdd3 = document.createElement("td");
    var tdd4 = document.createElement("td");
    var tdd5 = document.createElement("td");

    tdd1.textContent = inputs.value;
    tdd2.textContent = emails.value;
    tdd3.textContent = sdts.value;
    tdd4.textContent = msvs.value;
    const editBtn = document.createElement("button");
    editBtn.textContent = "sua";
    editBtn.onclick = () => editRow(newrow);
    tdd5.appendChild(editBtn);
    newrow.appendChild(tdd1);
    newrow.appendChild(tdd2);
    newrow.appendChild(tdd3);
    newrow.appendChild(tdd4);
    newrow.appendChild(tdd5);
    tables.appendChild(newrow);
    resetForm();
}

const editRow = (row) => {
    editingRow = row ;
    inputs.value = row.children[0].textContent;
    emails.value = row.children[1].textContent;
    sdts.value = row.children[2].textContent;
    msvs.value = row.children[3].textContent;
    
    btnAction.textContent = "luu";
}

const saveRow = () => {
    if(!editingRow) return;
    editingRow.children[0].textContent = inputs.value;
    editingRow.children[1].textContent = emails.value;
    editingRow.children[2].textContent = sdts.value;
    editingRow.children[3].textContent = msvs.value;

    resetForm();

    editingRow = null;
    btnAction.textContent = "them";

}

const resetForm = () => {
    inputs.value = "";
    emails.value = "";
    sdts.value = "";
    msvs.value = "";

}