function searchProduct() {

    let product = document.getElementById("search").value;

    if(product == "") {
        alert("Please enter a product name.");
    } else {
        alert("Searching for: " + product);
    }

}