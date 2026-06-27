
// CALCULATE TOTAL
function calculateTotal() {
    let total = 0;

    document.querySelectorAll(".price").forEach(el => {
        total += Number(el.getAttribute("data-price"));
    });

    document.getElementById("totalPrice").innerText = "₹" + total;
}

// RUN ON LOAD
calculateTotal();


// PLACE ORDER
function placeOrder() {

    const items = [];

    document.querySelectorAll(".order-item .item-name").forEach(el => {
        items.push(el.innerText);
    });

    const total = document.getElementById("totalPrice").innerText;

    fetch("/api/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            items,
            total
        })
    })
    .then(res => res.json())
    .then(data => {
        alert("Order placed successfully!");
        console.log(data);
    })
    .catch(err => {
        console.log("Error:", err);
    });
}