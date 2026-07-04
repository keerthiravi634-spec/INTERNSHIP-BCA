function postProduct() {

    let name = document.getElementById("productName").value;
    let category = document.getElementById("category").value;
    let price = document.getElementById("price").value;
    let description = document.getElementById("description").value;

    if(name=="" || category=="" || price=="" || description==""){
        alert("Please fill all the fields.");
    }
    else{
        alert("Product posted successfully!");
    }

}