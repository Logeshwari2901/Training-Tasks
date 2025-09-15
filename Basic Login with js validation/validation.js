document.addEventListener("DOMContentLoaded", function (){
    const formContainer = document.getElementById("registrationForm");

    formContainer.addEventListener("submit", function (e){
        e.preventDefault();
        document.querySelectorAll(".error").forEach(el => el.textContent = "");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');
        const language = document.getElementById("language").value;
        const mobile = document.getElementById("mobile").value.trim();
        const study = document.querySelector('input[name="study"]:checked');
        const status = document.querySelector('input[name="status"]:checked');
        const address = document.getElementById("address").value.trim();

        let isValid = true;
        if(!name){
            document.getElementById("nameError").textContent = "enter a name";
            isValid = false;
        } else if (!/^[A-Za-z\s]+$/.test(name)){
            document.getElementById("nameError").textContent = "Name should contain only alphabets";
            isValid = false;
        }
        
        if(!email){
            document.getElementById("emailError").textContent = "enter your email";
            isValid = false;
        } else if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,3}$/i.test(email)) {
            document.getElementById("emailError").textContent = "Enter email address";
            isValid = false;
        }
        if(!gender){
            document.getElementById("genderError").textContent = "select gender";
            isValid = false;
        }
        if(!mobile){
            document.getElementById("mobileError").textContent = "enter 10 digit number";
            isValid = false;
        } else if (!/^\d{10}$/.test(mobile)){
            document.getElementById("mobileError").textContent = "only 10 digits";
            isValid = false;
        }
        if(!language){
            document.getElementById("languageError").textContent = "select a language";
            isValid = false;
        }
        if (!study){
            document.getElementById("studyError").textContent = "select an option";
            isValid = false;
        }
        if(!status){
            document.getElementById("statusError").textContent = "select marital status";
            isValid = false;
        }
        if(!address){
            document.getElementById("addressError").textContent = "enter the address";
            isValid = false;
        }
        if(isValid){
            localStorage.setItem("name", name);
            localStorage.setItem("email", email);
            localStorage.setItem("gender", gender.value);
            localStorage.setItem("mobile", mobile);
            localStorage.setItem("language", language);
            localStorage.setItem("study", study.value);
            localStorage.setItem("status", status.value);
            localStorage.setItem("address", address);
            
            window.location.href = "details.html";
}

    });
    const nameField = document.getElementById("name");
    nameField.addEventListener("keypress", function (e){
    let char = String.fromCharCode(e.which);
    if (!/[A-Za-z\s]/.test(char)){
        e.preventDefault(); 
    }
});


nameField.addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z\s]/g, ""); 
});
const mobileField = document.getElementById("mobile");
    mobileField.addEventListener("keypress", function (e){
        let char = String.fromCharCode(e.which);
        if (!/[0-9]/.test(char)) {
            e.preventDefault();
        }
    });

     mobileField.addEventListener("input", function(){
        this.value = this.value.replace(/[^0-9]/g, "");
        if (this.value.length >10) {
            this.value = this.value.slice(0, 10);
        }
});

});
