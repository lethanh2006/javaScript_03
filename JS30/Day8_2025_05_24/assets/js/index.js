const buttons = document.querySelectorAll(".btn");
const box1 = document.querySelector('.box1');
buttons.forEach(button => {
    button.addEventListener('click',() => {
        const val = button.value;
        if (val == 'C'){
            box1.textContent= "";
        } else if (val == '='){
            box1.textContent = eval(box1.textContent);
        } else {
            box1.textContent += val;
        }
    });
});
