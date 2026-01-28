function submit() {
    let day = Number(document.getElementById("day").value);
    let month = Number(document.getElementById("month").value);
    let year = Number(document.getElementById("year").value);
    let birthDay = new Date(year, month, day);
    let today = new Date();
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth() + 1;
    let currentDay = today.getDate();
    let ageYears = today.getFullYear() - birthDay.getFullYear();
    let agemonth = today.getMonth() - birthDay.getMonth() + 1;
    let ageday = today.getDate() - birthDay.getDate();

    if (year > 99 && year <= currentYear && month > 0 && month < 13 && day > 0 && day < 32) {
        if (year == currentYear && month == currentMonth && day > currentDay) {
            document.getElementById("alert").innerText = "Enter valid input"
        } else {
            if (ageday < 0) {
                agemonth -= 1;
                ageday += new Date(today.getFullYear(), today.getMonth() - 1, 0).getDate();
            };
            if (agemonth < 0) {
                ageYears -= 1;
                agemonth += 12;
            };
            let opYear = document.getElementById("opYear");
            let opMonth = document.getElementById("opMonth");
            let opDay = document.getElementById("opDay");
            opYear.innerText = ageYears;

            opMonth.innerText = agemonth;
            opDay.innerText = ageday;
            document.getElementById("alert").innerText = ""
        };
    } else {
        document.getElementById("alert").innerText = "Enter valid input"
    };
    // differnce------------->
    let diffYear = currentYear - year;
    let diffMonth = currentMonth - month;
    let diffDay = currentDay - day;
    if (diffDay < 0) {
        diffDay = diffDay + 31;
        diffMonth--;
    }
    if (diffMonth < 0) {
        diffMonth = diffMonth + 12;
        diffYear--;
    }

    if (diffYear < 18) {
        diffYear = 18 - diffYear;
        diffMonth = 0 - diffMonth;
        diffDay = 0 - diffDay;
        document.getElementById("result").innerText = "Minor";
        document.getElementById("reYear").innerText = diffYear;
        document.getElementById("reMonth").innerText = diffMonth;
        document.getElementById("reDay").innerText = diffDay;
        if (diffDay < 0) {
            document.getElementById("reDay").innerText = diffDay + 31;
            document.getElementById("reMonth").innerText = diffMonth - 1;
        }
        if (diffMonth < 0) {
            document.getElementById("reMonth").innerText = diffMonth + 12;
            document.getElementById("reYear").innerText = diffYear - 1;
        }

    } else if (diffYear > 18) {
        diffYear = diffYear - 18;
        diffMonth = diffMonth;
        diffDay = diffDay;
        document.getElementById("result").innerText = "Major";
        document.getElementById("reYear").innerText = diffYear;
        document.getElementById("reMonth").innerText = diffMonth;
        document.getElementById("reDay").innerText = diffDay;
    } else {
        diffYear = 0;
        diffMonth = diffMonth;
        diffDay = diffDay;
        document.getElementById("result").innerText = "Major";
        document.getElementById("reYear").innerText = diffYear;
        document.getElementById("reMonth").innerText = diffMonth;
        document.getElementById("reDay").innerText = diffDay;
    };

};
