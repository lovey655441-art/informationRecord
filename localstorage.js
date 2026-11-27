async function setitem(value) {

    let response = await fetch("http://localhost:5000/api/Add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(value)
    });

    let result = await response.json();

    console.log(result);
}
async function setitem(value) {

    let response = await fetch("http://localhost:5000/api/Add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(value)
    });

    let result = await response.json();

    console.log(result);
}