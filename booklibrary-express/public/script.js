const form = document.getElementById('bookForm');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const price = Number(document.getElementById('price').value);

    const response = await fetch('/books', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            title,
            author,
            price
        })

    });

    const data = await response.json();

    document.getElementById('message').innerText = data.message;

    form.reset();

});