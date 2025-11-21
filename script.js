const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const profileCard = document.getElementById("profileCard");
const profileImage = document.getElementById("profileImage");

const updateNameBtn = document.getElementById("updateNameBtn");
const updateRoleBtn = document.getElementById("updateRoleBtn");
const updateBioBtn = document.getElementById("updateBioBtn");
const updateImageBtn = document.getElementById("updateImageBtn");

// Task 1: Update Name
updateNameBtn.addEventListener("click", () => {
    const newName = prompt("Enter a new name:");
    if (newName) {
        profileName.textContent = newName;
    }
});

// Task 2: Update Role
updateRoleBtn.addEventListener("click", () => {
    const newRole = prompt("Enter a new role:");
    if (newRole) {
        profileRole.textContent = newRole;
    }
});

// Task 3: Update Bio 
updateBioBtn.addEventListener("click", () => {
    const newBio = prompt("Enter a new bio:");
    if (newBio) {
        profileBio.textContent = newBio;
    }
});

// Bonus: Update Image
updateImageBtn.addEventListener("click", () => {
    const newImageUrl = prompt("Enter new image URL:");
    if (newImageUrl) {
        profileImage.src = newImageUrl;
    }
});
