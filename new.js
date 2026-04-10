function searchTable() {
    let input = document.getElementById("searchInput");
    let filter = input.value.toLowerCase();
    let table = document.getElementById("productTable");
    let tr = table.getElementsByTagName("tr");
    let found = false;

    for (let i = 1; i < tr.length; i++) {
        let td = tr[i].getElementsByTagName("td")[0]; 

        if (td) {
            let textValue = td.textContent || td.innerText;

            if (textValue.toLowerCase().includes(filter)) {
                tr[i].style.display = "";
                found = true;
            } else {
                tr[i].style.display = "none";
            }
        }
    }

    let noResultRow = document.getElementById("noResultRow");

    if (!found) {
        if (!noResultRow) {
            let row = table.insertRow(-1);
            row.id = "noResultRow";
            let cell = row.insertCell(0);
            cell.colSpan = 2;
            cell.style.color = "red";
            cell.style.textAlign = "center";
            cell.innerHTML = "No results found";
        }
    } else {
        if (noResultRow) {
            noResultRow.remove();
        }
    }
}