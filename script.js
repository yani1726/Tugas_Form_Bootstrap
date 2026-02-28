document.getElementById("pelangganForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("✅ Data pelanggan berhasil disimpan!");

    this.reset();
});