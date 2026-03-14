const greetingEl = document. getElementById('greeting' )

fetch('/greet')
.then(res => res.json())
.then(data => greetingEl. textContent = data.greeting )
