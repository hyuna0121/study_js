// fetch("http://localhost:82/")
//   .then(r => r.json())
//   .then(r => console.log(r))
//   .catch(e => console.log(e));

console.log('storage');

localStorage.setItem("k1", "mangmang");
sessionStorage.setItem("k2", "mang2");

console.log("local : ", localStorage.getItem("k1"));
console.log("session : ", sessionStorage.getItem("k2"));
