let qty = 1;

document.getElementById("plus").onclick = () => {
    qty++;
    document.getElementById("qty").innerText = qty;
};

document.getElementById("minus").onclick = () => {
    if (qty > 1) qty--;
    document.getElementById("qty").innerText = qty;
};
