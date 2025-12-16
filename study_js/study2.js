const add = document.getElementById('add');
const btn = document.getElementById('btn');
const result = document.getElementById('result');
const del = document.getElementsByClassName('del');

let idx = 0;

result.addEventListener('click', (e) => {
  let element = e.target;
  if (element.classList.contains('del')) {
    // console.log(element.parentNode); // 이벤트 위임
    // console.log(element.parentElement); // 이벤트 위임
    // element.parentElement.remove();
    let d = element.getAttribute("data-del-idx")
    document.getElementById("id" + d).remove();
  }
});

btn.addEventListener('click', () => {
  let v = add.value;
  // result.innerText = v;
  // result.innerHTML = result.innerHTML + "<h3>" + v +"</h3>";
  let d = document.createElement("div"); // <div></div>
  d.setAttribute("id", "id" + idx);

  let t = document.createTextNode = v;
  d.append(t);
  let b = document.createElement("button");
  b.setAttribute("data-del-idx", idx);

  b.innerHTML = 'x';
  b.classList.add("del");
  d.append(b);
  // let a = document.createAttribute("id", "test");
  // d.setAttributeNode(a); // <div id="test"></div>
  // d.id = "test";
  // d.innerHTML = v;

  idx++;

  result.append(d);
});
