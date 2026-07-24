const btn = document.getElementById("btn");
const title = document.getElementById("title");

btn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        title.innerHTML = "🌙 Dark Mode";
    } else {
        title.innerHTML = "🌞 Light Mode";
    }

});
