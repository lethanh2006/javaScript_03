// bai1
// var n = prompt()
// const check = (n) => {
//     if (n % 2 == 0 ){
//         return "so chan";
//     }
//     else {
//         return "so le";
//     }
// }
// console.log(check(n));


// bai2
// var n = 5 ;
// const ans = (n) => {
//     var res = 1 ;
//     for (let i = 1 ; i <= n ; i++){
//         res *= i ;
//     }
//     return res ;
// }
// console.log(ans(n));


// bai3 
// const dem = () => {
//     var res = 0 ;
//     for (let i = 1 ; i <= 100 ; i++){
//         if (i % 3 == 0 && i % 5 == 0) {
//             res++ ;
//         }
//     }
//     return res ;
// }
// console.log(dem());

// bai4 
// var n = 10 ;
// const tinh = () => {
//     var summ = 0 ;
//     for (let i = 1 ; i < n ; i++){
//         if (i % 2 != 0 ){
//             summ += i;
//         }
//     }
//     return summ ;
// }
// console.log(tinh(n));

// bai5
// var n = prompt()
// const bangcuuchuong = (n) => {
//     for (let i = 1 ; i <= 10 ; i++){
//         console.log(`${n} x ${i} = ${n*i}`);
//     }
// }
// bangcuuchuong(n);

// bai6
// var n = 8 ;
// const laSoNguyenTo = (n) => {
//     if (n < 2) return false;
//     for (let i = 2 ; i <= Math.sqrt(n) ; i++){
//         if ( n % i  == 0) return false; 
//     }
//     return true;
// }
// if (laSoNguyenTo(n)){
//     console.log("snt");
// }
// else{
//     console.log("kosnt");
// }

// bai7
// const veTamGiac = () => {
//     for (let i = 1 ; i <= 3 ; i++){
//         var res = "";
//         for (let j = 1 ; j <= 3 ; j++){
//             if (i >= j) res += "*";
//         }
//         console.log(res);
//     }
// }
// veTamGiac();

// bai8
// var n = 5
// const xepLoai = (n) => {
//     if (n >= 9 ) return "Xuất sắc";
//     if (n >= 8 ) return "Giỏi ";
//     if (n >= 6.5 ) return "Khá";
//     if (n >= 5 ) return "Trung bình";
//     if (n < 5 ) return "Yếu";
// }
// console.log(xepLoai(n));

// bai9

// var n = 1234;
// const  tongChuSo = (n) => {
//     var summ = 0 ;
//     while(n) {
//         let res = n % 10 ;
//         summ += res ;
//         n = parseInt(n / 10 );
//     }
//      return summ;
// }
// console.log(tongChuSo(n));

