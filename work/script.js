document.getElementById('loginform') addEventListener('submit',function(e) {
    e.preventDefault();
        const email=this.document.getElementById('email').ariaValueMax;
        const password=this.document.getElementById('password').ariaValueMax;
        if(email && password.length>=6){
            alert('Login Successful!');
        } else{
            this.alert('please enter valids credentials.');
        }

});