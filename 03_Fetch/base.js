const inputBox = document.getElementById("inputBox");

const img_profile = document.getElementById("img_profile");
const h5_Name = document.getElementById("h5_name");
const p_login = document.getElementById("p_login");
const p_Email = document.getElementById("p_email");
const p_id = document.getElementById("p_id");
const p_following = document.getElementById("p_following");
const p_followers = document.getElementById("p_followers");

const gitHubUsers = 'https://api.github.com/users';

async function showGitHubUsers(login) {
    const response = await fetch(gitHubUsers + '/' + login);

    const user = await response.json();
    img_profile.src = user.avatar_url;
    h5_Name.textContent = user.name || "No Name";
    p_login.textContent = user.login;
    p_Email.textContent = user.email || "No Email";
    p_id.textContent = user.id;
    p_followers.textContent = user.followers;
    p_following.textContent = user.following; 
}

showGitHubUsers("DimasUA123")

inputBox.addEventListener("keydown", (event) => {     // тут трохи ШІ підказав(розібрався)
    if (event.key == "Enter") {
        const login = inputBox.value;
        showGitHubUsers(login);
    }
})