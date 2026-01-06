const loginForm=document.querySelector('form');


loginForm.addEventListener('submit',(event)=>
{
    event.preventDefault();

const email=document.getElementById('username').value;
const password=document.getElementById('password').value;

const emailError=document.getElementById('userError');
const passError=document.getElementById('passError');


    let valid=true;

     let mailValue1 = email.trim()
    if (!mailValue1) {
        emailError.textContent = 'Enter valid characters';
        emailError.style.color = "red";
        return false;
    }


    let passValue1 = password.trim();
    if (!passValue1) {
        passError.textContent = 'Enter valid characters';
        passError.style.color = "red";
        return false;
    }

    else if (passValue1.length < 8 || passValue1.length > 12) {
        passError.textContent = 'Characters should be between 8 to 12';
        passError.style.color = "red";
        return false;
    }

    if(valid)
    {
        let storedData=JSON.parse(localStorage.getItem("SignupData"))
        if(!storedData)
        {
            alert('invalid credentials')
        }

       if(email===storedData.mail||storedData.number && password===storedData.password)
        {
            alert('Login successfull');
            window.location.href= "../HOMEPAGE/homepage.html";
        }


       
    }


})

