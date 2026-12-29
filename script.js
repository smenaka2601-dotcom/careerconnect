document.getElementById("searchBtn").addEventListener("click", function() {

    let search = document.getElementById("searchInput").value.toLowerCase();

    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(function(job) {
        if (job.innerText.toLowerCase().includes(search)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });

});

function login() {
    alert("Login page coming soon!");
}