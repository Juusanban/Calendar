var currentYear = 0;
var currentMonth = 0;

function generateCalendar() {
    var input = document.getElementById("dateInput").value;
    var message = document.getElementById("message");
    var monthTitle = document.getElementById("monthTitle");
    var calendar = document.getElementById("calendar");

    message.textContent = "";
    monthTitle.textContent = "";
    calendar.innerHTML = "";

    if (input.length !== 6) {
        message.textContent = "YYYYMM の6文字で入力してください。";
        return;
    }

    var year = Number(input.slice(0, 4));
    var month = Number(input.slice(4, 6));

    if (isNaN(year) || isNaN(month)) {
        message.textContent = "数字で入力してください。";
        return;
    }

    if (month < 1 || month > 12) {
        message.textContent = "月は 01 から 12 までです。";
        return;
    }

    currentYear = year;
    currentMonth = month;

    drawCalendar(year, month);
}

function drawCalendar(year, month) {
    var monthTitle = document.getElementById("monthTitle");
    var calendar = document.getElementById("calendar");

    monthTitle.textContent = year + "年 " + month + "月";

    var firstDay = new Date(year, month - 1, 1).getDay();
    var lastDay = new Date(year, month, 0).getDate();

    var today = new Date();
    var todayYear = today.getFullYear();
    var todayMonth = today.getMonth() + 1;
    var todayDate = today.getDate();

    var html = "<table>";
    html += "<tr>";
    html += "<th class='sun'>日</th>";
    html += "<th>月</th>";
    html += "<th>火</th>";
    html += "<th>水</th>";
    html += "<th>木</th>";
    html += "<th>金</th>";
    html += "<th class='sat'>土</th>";
    html += "</tr><tr>";

    var i;
    for (i = 0; i < firstDay; i++) {
        html += "<td class='empty'></td>";
    }

    var day;
    for (day = 1; day <= lastDay; day++) {
        var weekIndex = (firstDay + day - 1) % 7;
        var className = "";

        if (weekIndex === 0) {
            className = "sun";
        } else if (weekIndex === 6) {
            className = "sat";
        }

        if (year === todayYear && month === todayMonth && day === todayDate) {
            if (className === "") {
                className = "today";
            } else {
                className += " today";
            }
        }

        html += "<td class='" + className + "'>" + day + "</td>";

        if ((firstDay + day) % 7 === 0 && day !== lastDay) {
            html += "</tr><tr>";
        }
    }

    var totalCells = firstDay + lastDay;
    var remain = totalCells % 7;

    if (remain !== 0) {
        var emptyCount = 7 - remain;
        var j;
        for (j = 0; j < emptyCount; j++) {
            html += "<td class='empty'></td>";
        }
    }

    html += "</tr></table>";

    calendar.innerHTML = html;
}

function prevMonth() {
    if (currentYear === 0) {
        return;
    }

    currentMonth--;

    if (currentMonth < 1) {
        currentMonth = 12;
        currentYear--;
    }

    updateInput();
    drawCalendar(currentYear, currentMonth);
}

function nextMonth() {
    if (currentYear === 0) {
        return;
    }

    currentMonth++;

    if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
    }

    updateInput();
    drawCalendar(currentYear, currentMonth);
}

function updateInput() {
    var monthText = currentMonth + "";
    if (currentMonth < 10) {
        monthText = "0" + currentMonth;
    }

    document.getElementById("dateInput").value = currentYear + monthText;
}