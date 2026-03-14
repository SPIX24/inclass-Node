const nameInput = document.getElementById('name')
const submitBtn = document.getElementById('submitBtn')

submitBtn.addEventListener('click', async (e) => {
    e.preventDefault()
    const name = nameInput. value

    try {
        const res = await fetch('/greet',
            {

                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({name})
            })
        } catch (e) {
            alert('Error sending data: ${e}')
        }
    })