function generateImage() {
    let input = document.getElementById("searchInput").value;
    let title = document.getElementById("imageTitle");

    if(input.trim() === "") {
        alert("Please enter something!");
        return;
    }

    title.innerText = input.toUpperCase();
}
