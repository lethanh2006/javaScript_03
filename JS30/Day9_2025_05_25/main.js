const select = document.getElementById("bg-select");
const button = document.getElementById("change-bg");

button.addEventListener('click' ,() =>{
    const selectImg = select.value;
    if (selectImg) {
        document.body.style.backgroundImage = `url('${selectImg}')`;
    }
});