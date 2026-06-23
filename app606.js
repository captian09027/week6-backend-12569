//1.สร้างฟังก์ชัน Callback เตรียมไว้
Function sayGoodbye() {
    console.log(`Bye bye!:See you again`);
}

//2.สร้างฟังก์ชันที่รับ Callback เข้ามาทำงานด้านใน
function greetUser(name, callbackFunction) {
    console.log(`Hello ${name}!`);
    //เรียกใช้งานฟังก์ชันที่ส่งเข้ามา
    callbackFunction();
}

//3.เรียกใช้งานฟังก์ชันหลัก โดยส่งฟังก์ชัน sayGoodbye เข้าไปเป็นพารามิเตอร์
greetUser("Somchai", sayGoodbye);