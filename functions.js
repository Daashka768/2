var xmlhttp = new XMLHttpRequest();

function makerequest(serverPage, objID) {
    var obj = document.getElementById(objID);

    xmlhttp.open("GET", serverPage, true);

    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            obj.innerHTML = xmlhttp.responseText;
        }
    }

    xmlhttp.send(null);
}

function showHideCalendar() {
    var calDiv = document.getElementById("calendarDiv");

    if (calDiv.innerHTML == "") {
        makerequest("/api/calendar.php", "calendarDiv");
    } else {
        calDiv.innerHTML = "";
    }
}

/* ===== LOGIN AJAX ===== */
function login(userType){
    var code = document.getElementById("code").value;
    var pass = document.getElementById("pass").value;

    xmlhttp.open("GET", "/api/login.php?code="+code+"&pass="+pass+"&type="+userType, true);

    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            document.getElementById("result").innerHTML = xmlhttp.responseText;
        }
    }

    xmlhttp.send(null);
}