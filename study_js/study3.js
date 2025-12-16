const btn = document.getElementById('btn');
const num = document.getElementById('num');
const titleList = document.getElementById('titles');

btn.addEventListener('click', () => {

  let n = num.value;

  console.log('start');
  fetch(`https://jsonplaceholder.typicode.com/posts/${n}`)
  // .then((res) => {return res.json()})
  .then(res => res.json())
  .then(res => {
    console.log(res.userId);
    console.log(res.title);

    let title = document.createElement('li');
    title.innerHTML = res.title;
    titleList.append(title);
  })
  .catch(e => console.log(e));
  console.log('finish');

}); // 비동기 방식이기때문에 start finish 사이에 log가 찍히지 않음, fetch가 끝나고 어떤 행동을 하고 싶다면 fetch안에 작성하거나 wait/awake 사용?