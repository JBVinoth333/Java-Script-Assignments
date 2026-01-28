function month() {
    let year = document.getElementById("year").value;
    let month = document.getElementById("month").value;
    let days;
    let monthDays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year < 1 || month < 1 || month > 12) {
        document.getElementById("days").innerText = "Invalid input";
    }
    if ((year % 4 == 0) && ((year % 100 != 0) || (year % 400 == 0))) {
        mon[2] = 29;
    }
    if (month > 0 && month < 13) {
        days = monthDays[month];
        document.getElementById("days").innerText = days;
    }
};





function milliToDay() {
    let milisec = new Date().getTime();
    document.getElementById("ms").innerText = milisec;
    let date = new Date(milisec);
    document.getElementById("date").innerText = date;
};






function compare() {
    let date1 = document.getElementById("date1").value;
    let date2 = document.getElementById("date2").value;
    if (date2 < date1) {
        document.getElementById("compare").innerText = `${date2} is less than ${date1}`;
    } else if (date2 == date1) {
        document.getElementById("compare").innerText = `${date1} and ${date2} are equal`;
    }
    else {
        document.getElementById("compare").innerText = `${date1} is less than ${date2}`;
    }
};










function weekend() {
    let week = document.getElementById("week").value;
    let date = new Date(week);
    let day = date.getDay();
    if (day == 0 || day == 6) {
        document.getElementById("wEnd").innerText = "Weekend";
    } else {
        document.getElementById("wEnd").innerText = "Weekday";
    }
};











function nextBirthDay() {
    let birthDate = document.getElementById("birthDate").value;
    let bDay = new Date(birthDate);
    let bMonth = bDay.getMonth();
    let bDate = bDay.getDate();
    let day = new Date();
    let year = day.getFullYear();
    let month = day.getMonth();
    let date = day.getDate();
    if ((month > bMonth) || (month == bMonth && date > bDate)) {
        year += 1;
    }
    let nextDate = new Date(year, bMonth, bDate);
    let left = nextDate - day;
    let nextdays = Math.ceil(left / (1000 * 60 * 60 * 24));
    document.getElementById("nextDate").innerText = `only ${nextdays} days left.`;
};















function quote() {
    let quote = `"She said, 'Hello there!"
'It's a sunny day!'`
    document.getElementById("quote").innerText = quote;
};





function poem() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let status = "";
    if (age > 0) {
        if (age > 18) {
            status = "Major";
        }
        else {
            status = "Minor";
        }
        let poem = `
        Hello Mr/Mrs ${name},I am vinoth.How are you.
        your age is ${age},so you are ${status}.
                 Thank you.
                              Your's
                              Vinoth.`
        document.getElementById("message").innerText = poem;
    } else {
        document.getElementById("message").innerText = "Invalid input";
    }
};












function shortMonth() {
    let month = document.getElementById("montha").value;
    if ((month > 0) && (month < 13)) {
        let monthnames = ["","Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        let name = monthnames[month];
        document.getElementById("short").innerText = name;
    }else {
        document.getElementById("msg").innerText = "Invalid month";
    };
};































function time() {
    let time = new Date();
    let hour = time.getHours();
    let m = hour >= 12 ? "pm" : "am";
    document.getElementById("m").innerText = `${hour}${m}`;
}




































function currenttime() {
    let time = new Date();
    let kolkata = time.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    let newYork = time.toLocaleString("en-US", { timeZone: "America/New_York" });
    let london = time.toLocaleString("en-US", { timeZone: "Europe/London" });
    document.getElementById("as").innerText = kolkata;
    document.getElementById("amer").innerText = newYork;
    document.getElementById("eur").innerText = london;
};








function currentdate() {
    let today = new Date();
    let en = today.toLocaleTimeString("en-US");
    let de = today.toLocaleTimeString("de-DE");
    let ja = today.toLocaleTimeString("ja-JP");
    let ar = today.toLocaleTimeString("ar-EG");
    document.getElementById("en").innerText = en;
    document.getElementById("de").innerText = de;
    document.getElementById("ja").innerText = ja;
    document.getElementById("ar").innerText = ar;
};