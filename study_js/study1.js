console.log("start");

const btn1 = document.getElementById("btn1");
// btn1.addEventListener('click', () => {
  //   console.log('click');
  // });
  // btn1.onclick = function () {
    //   console.log("click2");
    // }
    
const all = document.getElementById("all");
const ch = document.getElementsByClassName("ch");

all.addEventListener("click", () => {
  all.getAttribute("checked");
  console.log(all.checked);

  for (c of ch) {
    c.checked = all.checked;
  }
});

// for, while
// for (let i = 0; i < ch.length; i++) {
//   console.log(ch[i]);
// }
// ch.forEach(element => {
//   console.log(element);
// });

// for (c of ch) {
//   c.addEventListener('click', function () {
//     console.log(this.value);
//   });
// }

for (c of ch) {
  c.addEventListener('click', (e) => {
    console.log(e.target.value);
  });
} // 이 방식을 더 많이 사용할 것

// for (i in ch) { }

// event 버블링, event 캡쳐링
