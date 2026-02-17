function generateProfile() {

    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let image = document.getElementById("image").value;
    let bio = document.getElementById("bio").value;

    document.getElementById("cardName").innerText = name;
    document.getElementById("cardRole").innerText = role;
    document.getElementById("cardBio").innerText = bio;
    document.getElementById("cardImage").src = image;
}
