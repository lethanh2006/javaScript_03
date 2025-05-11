// 1. Kiểu dữ liệu Boolean
// Thể hiện logic đúng/sai và có hai giá trị là true và false
// var a = true;
// var b = false;
// 2. Kiểu dữ liệu Number
// Kiểu number có thể xem là kiểu tổng hợp của int, float, double,...trong các ngôn ngữ lập trình khác. Hiểu đơn giản number là kiểu dữ liệu dạng số
// var number = 10;
// 3. Kiểu dữ liệu string
// Kiểu dữ liệu string hay còn gọi kiểu chuỗi, nó cho phép chứa dữ liệu dưới dạng text. Bạn có thể sử dụng dấu ngoặc đơn hoặc ngoặc kép để biểu diễn nó.
// var name = 'Zent Coding School';
// 4. Kiểu dữ liệu undefined
// Trong javascript, khi một biến được khai báo nhưng không được gắn với bất kỳ giá trị nào thì biến đó sẽ có kiểu dữ liệu undefined và giá trị undefined
// var test;
// Không được gán với giá trị nào => undefined
// 5. Kiểu dữ liệu null
// Trong javascript hỗ trợ kiểu dữ liệu null, có nghĩa là không có gì. Khi bạn gán một biến với giá trị là null thì nó sẽ áp dụng kiểu dữ liệu này.
// var test = null;


var a =  2 ;
console.log(a);

for (var i = 0; i <= 10; i++) {
    //nếu i = 5 thì bỏ qua vòng lặp
    if (i == 5) {
        continue;
    }
    //in ra i hiện tại
    document.write(i + '<br>');
}