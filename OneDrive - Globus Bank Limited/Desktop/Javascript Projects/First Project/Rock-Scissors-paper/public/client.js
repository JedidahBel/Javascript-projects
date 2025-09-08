const socket = new webSocket("ws://localhost:3000");
socket.omnmessage = (event) => {
  const data = JSON.parse(event.data);

  if(data.type === 'WAITING'){
    document.getElementById('status').innerText = data.message;
  }
  if(data.type === 'RESULT'){
    document.getElementById('result').innerText = `Game Result: ${data.result}`;
    document.getElementById('status').innerText = `Play again!`;
  }
};

document.querySelectorAll('.choice').forEach(button =>{
    button.addEventListener('click', () =>{
        const choice =button.dataset.choice;
        socket.send(JSON.stringify({ type: 'CHOICE', choice }))
        document.getElementById('status').innerText = 'Waiting for opponent...';
    })
});

document.querySelectorAll('.choice').forEach(button => {
    button.addEventListener('click', () =>{
        button.style.transform = 'scale(1.5)';
        setTimeout(() => button.style.transform = 'scale(1)', 300)
    })
})