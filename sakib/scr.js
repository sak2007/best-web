    // Current Year
    document.getElementById("year").innerHTML = new Date().getFullYear();

    // Live Date & Time
    function updateDateTime() {
        const now = new Date();

        const options = {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        };

        const date = now.toLocaleDateString("en-US", options);
        const time = now.toLocaleTimeString();

        document.getElementById("datetime").innerHTML =
            `${date} | ${time}`;
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);