console.log("first.js connected");

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", function () {
      if (confirm("Are you sure you want to delete this product?")) {
        this.closest("tr").remove();
      }
    });
  });
});



document.getElementById("searchInput").addEventListener("keyup", function () {
  let filter = this.value.toLowerCase();
  let rows = document.querySelectorAll("#productTable tbody tr");
  let found = false;

  rows.forEach(row => {
    let name = row.cells[1].innerText.toLowerCase();

    if (name.includes(filter)) {
      row.style.display = "";
      found = true;
    } else {
      row.style.display = "none";
    }
  });

  document.getElementById("noResults").style.display = found ? "none" : "block";
});
