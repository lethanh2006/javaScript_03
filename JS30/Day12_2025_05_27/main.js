const changh1 = document.querySelector("h1");
const buttons = document.getElementsByClassName("btn");
const inputs = document.getElementsByClassName("inp");
console.log(buttons[0].value);

const handlechange = () => {
    var inputs = document.getElementById("inp");
    const li = document.createElement('li');
    li.textContent = inputs.value;
    const delebutton = document.createElement("button");
    delebutton.textContent = 'delete';
    delebutton.className = 'delete-btn';
    delebutton.onclick = () => {
        li.remove();
    }
    li.appendChild(delebutton);
    document.getElementById('todo-list').appendChild(li);
    inputs.value ='';
}


changh1.textContent = "udu top 1";
// getElementsByClassName : trả ra 1 dạng kiểu mảng  phải chỉ vào phần tử 0 thì mới lấy ra đc value (chứa nhiều phần tử)
// getElementsById : trả ra 1 dom có thể lấy ra value. và nó theo id
// querySelector: trả về 1 dom và trả về phần tử đầu tiên khớp (1 dom)
// querySelectorAll : trả về 1 list tất cả các phần tử 
