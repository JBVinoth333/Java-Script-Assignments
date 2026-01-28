function submit() {
    let day = Number(document.getElementById("day").value);
    let month = Number(document.getElementById("month").value);
    let year = Number(document.getElementById("year").value);
    let opYear = document.getElementById("opYear");
    let opMonth = document.getElementById("opMonth");
    let opDay = document.getElementById("opDay");
    let reYear = document.getElementById("reYear");
    let reMonth = document.getElementById("reMonth");
    let reDay = document.getElementById("reDay");
    let result = document.getElementById("result");
    
    console.log(day, month, year);
    let date = new Date();
    let currentMonth = date.getMonth() + 1;
    let currentDay = date.getDate();
    let currentYear = date.getFullYear();
    console.log(currentDay, currentMonth, currentYear);
    if ((year >= 1) && (year < currentYear) && (month >= 1) && (month <= 12)) {
        if (((year % 400) == 0) || ((year % 4) == 0) && !((year % 100) == 0)) {
            if (((month == 2) && ((day <= 29) && (day >= 1))) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && ((day <= 31) && (day >= 1))) || ((month == 4 || 6 || 9 || 11) && ((day <= 30) && (day >= 1)))) {
                opYear.innerText = currentYear - year ;
                if ((currentMonth == month) && (currentDay == day)) {
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                } else if ((currentMonth == month) && !(currentDay == day)) {
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                }
                else{
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                }
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        } else {
            if (((month == 2) && (day <= 28) && (day >= 1)) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && (day <= 31) && (day >= 1)) || ((month == 4 || 6 || 9 || 11) && (day <= 30) && (day >= 1))) {
                opYear.innerText = currentYear - year ;
                if ((currentMonth == month) && (currentDay == day)) {
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                } else if ((currentMonth == month) && !(currentDay == day)) {
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                }
                else{
                    opMonth.innerText = currentMonth - month;
                    opDay.innerText = currentDay - day;
                }
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        }
    }
    else if ((year == currentYear) && (month >= 1) && (month < currentMonth)) {
        if (((year % 400) == 0) || ((year % 4) == 0) && !((year % 100) == 0)) {
            if (((month == 2) && ((day <= 29) && (day >= 1))) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && ((day <= 31) && (day >= 1))) || ((month == 4 || 6 || 9 || 11) && ((day <= 30) && (day >= 1)))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        } else {
            if (((month == 2) && (day <= 28) && (day >= 1)) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && (day <= 31) && (day >= 1)) || ((month == 4 || 6 || 9 || 11) && (day <= 30) && (day >= 1))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;


            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        }
    }
    else if ((year == currentYear) && (month == currentMonth) && (day < currentDay)) {
        if (((year % 400) == 0) || ((year % 4) == 0) && !((year % 100) == 0)) {
            if (((month == 2) && ((day <= 29) && (day >= 1))) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && ((day <= 31) && (day >= 1))) || ((month == 4 || 6 || 9 || 11) && ((day <= 30) && (day >= 1)))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        } else {
            if (((month == 2) && (day <= 28) && (day >= 1)) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && (day <= 31) && (day >= 1)) || ((month == 4 || 6 || 9 || 11) && (day <= 30) && (day >= 1))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        }
    }
    else if ((year == currentYear) && (month == currentMonth) && (day == currentDay)) {
        if (((year % 400) == 0) || ((year % 4) == 0) && !((year % 100) == 0)) {
            if (((month == 2) && ((day <= 29) && (day >= 1))) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && ((day <= 31) && (day >= 1))) || ((month == 4 || 6 || 9 || 11) && ((day <= 30) && (day >= 1)))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        } else {
            if (((month == 2) && (day <= 28) && (day >= 1)) || ((month == 1 || 3 || 5 || 7 || 8 || 10 || 12) && (day <= 31) && (day >= 1)) || ((month == 4 || 6 || 9 || 11) && (day <= 30) && (day >= 1))) {
                opYear.innerText = currentYear - year;
                opMonth.innerText = currentMonth - month;
                opDay.innerText = currentDay - day;
            } else {
                document.getElementById("alert").innerText = "Enter the correct input!";
            }
        }
    }
    else {
        document.getElementById("alert").innerText = "Enter the correct input!";
    }
    if(day<opDay){
          result.innerText="Minor";
              reYear.innerText=opYear.innerText- year;
              reMonth.innerText=opMonth.innerText-month;
              reDay.innerText=opDay.innerText-day;
              if(reDay<0){
                         reMonth.innerText--;
                         reDay.innerText+=new Date(day.getFullYear(),day.getMonth(),0).getDate();
              }
              if(reMonth.innerText<0){
                reYear.innerText--;
                reMonth.innerText +=12;

              }
    }else{
        result.innerText="Major";
              reYear.innerText=opYear.innerText- year-opYear.innerText ;
              reMonth.innerText=month-opMonth.innerText;
              reDay.innerText=day-opDay.innerText;
              if(reDay<0){
                         reMonth.innerText--;
                         reDay.innerText+=new Date(day.getFullYear(),day.getMonth(),0).getDate();
              }
              if(reMonth.innerText<0){
                reYear.innerText--;
                reMonth.innerText +=12;

              }
    }
}

// if(((year % 400) == 0) || ((year % 4) == 0) && !((year % 100) == 0)){
//         if(opYear.innerText>=18){
//             result.innerText="Major";
//             if(opYear.innerText>=18){
//               reYear.innerText=opYear.innerText- 18;
//               reMonth.innerText=opMonth.innerText;
//               reDay.innerText=opDay.innerText;
//           }
//         }
//         else{
//         result.innerText="Minor";
//         reYear.innerText=18 - opYear.innerText;
//         reMonth.innerText=Number(opMonth.innerText);
//         reDay.innerText=opDay.innerText;
//         }
//     } else {
//         if(opYear.innerText>=18){
//             result.innerText="Major";
//             if(opYear.innerText>=18){
//               reYear.innerText=opYear.innerText- 18;
//               reMonth.innerText=opMonth.innerText;
//               reDay.innerText=opDay.innerText;
//           }
//         }
//         else{
//         result.innerText="Minor";
//         reYear.innerText=18 - opYear.innerText;
//         reMonth.innerText= Number(opMonth.innerText);
//         reDay.innerText=opDay.innerText;
//         }
//     }


