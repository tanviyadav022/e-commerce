const searchBox = document.getElementById("searchBox");
const rows = document.querySelectorAll("#productTable tbody tr");
const noData = document.getElementById("noData");

// SEARCH
searchBox.addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  let visible = 0;

  rows.forEach(row => {
    let text = row.innerText.toLowerCase();

    if (text.includes(value)) {
      row.style.display = "";
      visible++;
    } else {
      row.style.display = "none";
    }
  });

  noData.style.display = visible === 0 ? "block" : "none";
});



// DELETE
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    
    // REMOVE ROW
    e.target.closest("tr").remove();

    // SHOW POPUP
    let toast = document.getElementById("toast");
    toast.style.display = "block";
    toast.innerText = " Product Deleted Successfully";

    // HIDE AFTER 2 SEC
    setTimeout(() => {
      toast.style.display = "none";
    }, 2000);
  }
 
});

// ADD BUTTON FUNCTION
let addButtons = document.querySelectorAll(".add");

addButtons.forEach(button => {
    button.addEventListener("click", function () {

        let row = this.closest("tr");
        let productName = row.children[1].innerText;

        let toast = document.getElementById("addToast");

        // Change message dynamically
        toast.innerText = productName + " added to cart";

        // Show toast
        toast.classList.add("show");

        // Hide after 2 sec
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    });
});