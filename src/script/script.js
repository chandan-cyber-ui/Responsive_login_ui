 function themeChange() {
      var themecheckbox = document.getElementById("themecheckbox");
      var frmlogin = document.getElementById("frmlogin");
      var btn = document.getElementById("btn");
      if (themecheckbox.checked) {
        frmlogin.className = "dark-theme";
        btn.className = "btn btn-light w-100";
      } else {
        frmlogin.className = "p-3";
        btn.className = "btn btn-dark w-100";
      }
    }

    function loginClick(event) {
      event.preventDefault(); // Prevent default form submission

      var username = document.getElementById("username").value.trim();
      var password = document.getElementById("password").value.trim();
      var error1 = document.getElementById("error1");
      var error2 = document.getElementById("error2");

      // Clear previous errors
      error1.innerHTML = "";
      error2.innerHTML = "";

      let isValid = true;

      if (username === "") {
        error1.innerHTML = "Username is required";
        isValid = false;
      }

      if (password === "") {
        error2.innerHTML = "Password is required";
        isValid = false;
      }
       if(username.length<4)
      {
          error1.innerHTML="name too short  min 4 charcter required";
          isValid = false;
      }
        if(username.length>10)
      {
          error1.innerHTML="name too long";
          isValid = false;
      }
      if(username.charCodeAt(0)>=65 && username.charCodeAt(0)<=90)
      {
        error1.innerHTML="";
        // isValid = false;
      }
      else {
        // error1.innerHTML="Name must start with uppercase letter";
         error1.innerHTML="Username is required";
        isValid = false;
        
      }
    if (/^\d+$/.test(username)) {
  error1.innerHTML = "Name must contain characters";
  isValid = false;
}

      if (isValid) {


        document.querySelector("span").innerHTML="Login Successfully.....".fontcolor('green')
       
        
      }
     
    }
    // =================validation==============
    function verifyName()
    {

      var username = document.getElementById("username").value.trim();
      var password = document.getElementById("password").value.trim();
      var error1 = document.getElementById("error1");
      var error2 = document.getElementById("error2");

      // if(username.length<4)
      // {
      //     error1.innerHTML="name too short";
      // }
      // else{
      //   error1.innerHTML
      // }
    }