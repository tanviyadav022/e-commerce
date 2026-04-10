
document.getElementById("image").addEventListener("change", function(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("preview");

    if (file) {
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
    }
});


document.getElementById("productForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let price = document.getElementById("price").value.trim();
    let quantity = document.getElementById("quantity").value.trim();
    let category = document.getElementById("category").value;
    let status = document.getElementById("status").value;


    if (name === "" || price === "" || quantity === "" || category === "" || status === "") {
        alert("Please fill all required fields!");
        return;
    }

    
    let product = {
        name: name,
        price: price,
        quantity: quantity,
        category: category,
        status: status,
    };

    console.log("Product Data:", product);


    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added Successfully ");


    document.getElementById("productForm").reset();
    document.getElementById("preview").style.display = "none";
});


function setLanguage(lang) {

    if (lang === "hi") {
        document.getElementById("title").innerText = "प्रोडक्ट जोड़ें";
        document.getElementById("labelName").innerText = "प्रोडक्ट नाम";
        document.getElementById("labelPrice").innerText = "कीमत";
        document.getElementById("labelQuantity").innerText = "मात्रा";
        document.getElementById("labelCategory").innerText = "श्रेणी";
        document.getElementById("labelStatus").innerText = "स्थिति";
        document.getElementById("labelImage").innerText = "इमेज अपलोड करें";
        document.getElementById("labelDesc").innerText = "विवरण";
        document.getElementById("submitBtn").innerText = "सबमिट करें";

    } else {
        document.getElementById("title").innerText = "Add Product";
        document.getElementById("labelName").innerText = "Product Name";
        document.getElementById("labelPrice").innerText = "Price";
        document.getElementById("labelQuantity").innerText = "Quantity";
        document.getElementById("labelCategory").innerText = "Category";
        document.getElementById("labelStatus").innerText = "Status";
        document.getElementById("labelImage").innerText = "Upload Image";
        document.getElementById("labelDesc").innerText = "Description";
        document.getElementById("submitBtn").innerText = "Submit";
    }
}