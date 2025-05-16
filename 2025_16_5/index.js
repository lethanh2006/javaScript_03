// //khởi tạo vòng lặp chạy từ 0 đến 10
// for (var i = 0; i <= 10; i++) {
//     //in ra i hiện tại
//     document.write('Anh xin lỗi em ! <br>');
//     //nếu i = 5 thì dừng vòng lặp
//     if (i == 5) {
//         break;
//     }
// }

// function xin_chao(name)
// {
//  document.write('Hi' + name);
// }
// xin_chao('Zent');
// xin_chao('Nam');
 
// function tinhTong(a,b) {
//     var sum = a + b;
//     return sum;
// }
// console.log(tinhTong(3,4));

// var a = 5 ;
// var b = 6 ;
// const check = (a,b) => {
//     return a+b;
// };
// const check = (a,b) =>  a+b;
// console.log(check(a,b));



// Định nghĩa hàm
// function getInfo(){
//     document.write("Sinh viên UDU <br>");
// }
// // Gọi hàm
// getInfo();

// function xinChao(name){
//     document.write("Xin chào " + name +"<br>");
// }

// xinChao("Ngọc");
// xinChao("Đức");

// function tinhTong_vi(a,b){
//     document.write("Tổng 2 số trong hàm: "+(a+b));
//     //return a+b;
// }

// function tinhTong_en(a,b){
//     document.write("Sum: "+(a+b));
//     //return a+b;
// }

// function tinhTong_kr(a,b){
//     document.write("합집합: "+(a+b));
//     //return a+b;
// }

// var tong = tinhTong(10,20);
// var tong2 = 10+20;
// document.write("<br> "+(tong + 10));



let count = 0;

for (let i = 0; i < 2; i++) {          
    for (let j = 0; j < 2; j++) {      
        for (let k = 0; k < 3; k++) {  
            if (count < 10) {
                console.log("uuuuuuuuuuuuuuuuu");
                count++;
            }
        }
    }
}
