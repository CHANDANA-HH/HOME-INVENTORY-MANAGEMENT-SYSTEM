const myForm = document.querySelector('form');



myForm.addEventListener('submit', (e) => {

    const fName = document.getElementById('firstName').value;
    const lName = document.getElementById('lastName').value;
    const number=document.getElementById('num').value;
    const pass = document.getElementById('pass').value;
    const cPass = document.getElementById('cPass').value;
    const mail = document.getElementById('mail').value;


    const fError = document.getElementById('firstError');
    const lError = document.getElementById('lastError');
    const mError = document.getElementById('mailError');
    const pError = document.getElementById('passError');
    const cpError = document.getElementById('confirmError');
    const numError=document.getElementById('numError');

    e.preventDefault();

    let isValid = true;

    

    //Firstname
    let firstValue = fName.trim();
    if (!firstValue) {
        fError.textContent = 'Please Enter valid data';
        fError.style.color = "red"
        return false;
    }
    
    else if (firstValue.length < 2 || firstValue.length > 15) {
        fError.textContent = "Characters should be between 2 to 15";
        fError.style.color = "red";
        return false;
    }

    //Lastname
    let lastValue = lName.trim();
    if (!lastValue) {
        lError.textContent = 'Please Enter valid data';
        lError.style.color = "red"
        return false;
    }
    else if (lastValue.length < 2 || lastValue.length > 15) {
        lError.textContent = "Characters should be between 2 to 15";
        lError.style.color = "red";
        return false;
    }



    //Mail
    let mailValue = mail.trim()
    if (!mailValue) {
        mError.textContent = 'Enter valid characters';
        mError.style.color = "red";
        return false;
    }

    //Number
    let numValue=number.trim();
    if(!numValue)
    {
        numError.textContent='Enter valid data';
        numError.style.color="red";
        return false;
    }
    else if(!/^[0-9]+$/.test(numValue))
    {
        numError.textContent='Enter only number';
        numError.style.color="red";
        return false;

    }
     else if(!/^[0-9]{10}$/.test(numValue))
    {
        numError.textContent='Enter your 10 digit phone number';
        numError.style.color="red";
        return false;

    }
    else if(!/^[6-9][0-9]{9}$/.test(numValue))
    {
        numError.textContent='Enter valid phone number';
        numError.style.color="red";
        return false;
    }



    //Password
    let passValue = pass.trim();
    if (!passValue) {
        pError.textContent = 'Enter valid characters';
        pError.style.color = "red";
        return false;
    }

    else if (passValue.length < 8 || passValue.length > 12) {
        pError.textContent = 'Characters should be between 8 to 12';
        pError.style.color = "red";
        return false;
    }

    //Confirm Password

    let cPassValue = cPass.trim()
    if (!cPassValue) {
        cpError.textContent = 'Enter valid characters';
        cpError.style.color = "red";
        return false;
    }
    else if (cPassValue != passValue) {
        cpError.textContent = 'Password wont match';
        cpError.style.color = "red";
        return false;

    }

    


    if(isValid)
    {
        let userData={
            firstname:firstValue,
            lastname:lastValue,
            mail:mailValue,
            password:passValue,
            cpass:cPassValue,
            number:numValue
        }

        localStorage.setItem('SignupData',JSON.stringify(userData));
        alert("Signup Successfull");
        window.location.href='../LOGIN/login.html'
    }



})