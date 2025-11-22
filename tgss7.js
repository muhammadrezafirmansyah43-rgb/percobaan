document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
    const dataTable = document.querySelector("#dataTable tbody");
    const majorSelect = document.getElementById("major");
    const otherMajorInput = document.getElementById("otherMajor");

    majorSelect.addEventListener("change", () => {
        otherMajorInput.classList.toggle("hidden", majorSelect.value !== "Lainnya");
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearErrors();

        const name = getValue("name");
        const email = getValue("email");
        const password = getValue ("password");
        const confirmPassword = getValue ("confirmPassword");
        let major = getValue("major");
        const otherMajor = getValue ("otherMajor");
        const phone = getValue ("phone");
        const editIndex = getValue ("editIndex");

        let valid = true;

        if(name == "") setError("nameError", "Nama tidak boleh kosong"), valid = false;
        if (!validateEmail(email)) setError("emailError", "Format email tidak valid"), valid = false;
        if (!validatePassword(password)) setError("passwordError", "Password minimal 8 karakter dan kombinasi huruf & angka"), valid = false;
        if (confirmPassword !== password) setError("confirmPasswordError", "Konfirmasi password tidak sama"), valid = false;
        if (major == "") setError("majorError", "Pilih jurusan terlebih dahulu"), valid = false;
        if (major == "Lainnya" && otherMajor == "") setError("majorError", "Isi jurusan lainnya"), valid = false;
        if (major == "Lainnya") major = otherMajor;
        if (!validatePhone(phone)) setError("phoneError", "Nomor HP harus diawali 08 dan hanya angka"), valid = false;

        if (!valid) return;

        const newData = { name, email, password, major, phone };
        const data = JSON.parse(localStorage.getItem("students")) || [];

        if  (editIndex == "") {
            data.push(newData);
        } else {
            data[editIndex] = newData;
            document.getElementById("editIndex").value = "";
        }

        localStorage.setItem("students", JSON.stringify(data));
        form.reset();
        otherMajorInput.classList.add("hidden");
        loadData();
    });

    document.getElementById("clearBtn").addEventListener("click", () => {
        if (confirm("Yakin ingin menghapus semua data?")) {
            localStorage.removeItem("students");
            loadData();
        }
    });

    function loadData() {
        const data = JSON.parse(localStorage.getItem("students")) || [];
        dataTable.innerHTML = "";
        

        data.forEach((item, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.major }</td>
            <td>${item.phone}</td>
            <td>
            <button class="action-btn" onclick="editData(${index})">Edit</button>
            <button class="action-btn delete" onclick="deleteData(${index})">Hapus</button>
            </td>
            `;
            dataTable.appendChild(row);
        });
    }

    loadData();
});

function getValue(id) {
    return document.getElementById(id).value.trim();
}

function setError(id, message) {
    document.getElementById(id).innerText = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach((el) => (el.innerText = ""));
}

function validateEmail(email) {
    return /^[^\s@]+@.[^\s@]+$/.test(email);
}

function validatePassword(password) {
    return /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d]{8,}$/.test(password);
}

function validatePhone(phone) {
    return/^08[0-9]{8,11}$/.test(phone);
}

function editData(index) {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    const item = data[index];
}

document.getElementById("name").value = item.name;
document.getElementById("email").value = item.email;
document.getElementById("password").value = item.password;
document.getElementById("confrimPassword").value = item.password;
document.getElementById("major").value = item.major;
document.getElementById("phone").value = item.phone;
document.getElementById("editIndex").value = item.editIndex;

if (!["TKJ", "TKR", "TSM", "DPIB", "APAT", "NKPI", "KEP"].includes(item.major)) {
    document.getElementById("major").value = "Lainnya";
    document.getElementById("otherMajor").value = item.major;
    document.getElementById("otherMajor").classList.remove("hidden");
}

function deleteData(index) {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    if (confirm(`Hapus data ${data[index].name}?`)) {
        data.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(data));
        location.reload();
    }
}