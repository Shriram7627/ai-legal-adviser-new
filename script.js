async function send() {
    let input = document.getElementById("input").value;

    let res = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({question: input})
    });

    let data = await res.json();

    let box = document.getElementById("chatbox");

    box.innerHTML += `<div style="text-align:right;">
        <p><b>You:</b> ${input}</p>
    </div>`;

    box.innerHTML += `<div style="text-align:left;">
        <p><b>AI:</b> ${data.answer}</p>
    </div>`;

    box.scrollTop = box.scrollHeight;
}