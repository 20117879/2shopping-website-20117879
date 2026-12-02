const date_today = new Date()

function displayDate() {
    document.querySelector('#date').insertAdjacentHTML('beforeend', `${date_today.getDate()}/${date_today.getMonth()+1}/${date_today.getFullYear()}`)
}

const timeLocal = () => {
  const time = new Date();
  document.querySelector("#time").innerHTML = time.toLocaleTimeString();
}

setInterval(timeLocal, 1000);
