function generatePassword(length) {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let password = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    return password;
}

function makePassword() {
    let pass1 = generatePassword(12);
    let pass2 = generatePassword(12);

    document.getElementById("result1").textContent = pass1;
    document.getElementById("result2").textContent = pass2;
}

function copyText(id) {
  let text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text);
  alert("Copied: " + text);
}
