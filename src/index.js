function formatDate(inputDate, format = "YYYY-MM-DD hh:mm:ss A") {
    const date = new Date(inputDate);

    if (isNaN(date.getTime())) {
        throw new Error("Invalid date format!");
    }

    let year = date.getFullYear();
    let shortYear = year.toString().slice(-2);
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    // Time
    let hours = date.getHours();
    let minutes = String(date.getMinutes()).padStart(2, "0");
    let seconds = String(date.getSeconds()).padStart(2, "0");

    let ampm = hours >= 12 ? "PM" : "AM";
    let twelveHour = hours % 12 || 12;
    twelveHour = String(twelveHour).padStart(2, "0");

    // Replace patterns
    return format
        .replace("YYYY", year)
        .replace("YY", shortYear)
        .replace("MM", month)
        .replace("DD", day)
        .replace("hh", twelveHour)
        .replace("HH", String(hours).padStart(2, "0"))
        .replace("mm", minutes)
        .replace("ss", seconds)
        .replace("A", ampm);
}

module.exports = { formatDate };
