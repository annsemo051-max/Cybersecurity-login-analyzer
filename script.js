let loginActivities = [
    { user: "Ann", ip: "192.168.1.10", status: "Success" },
    { user: "John", ip: "192.168.1.11", status: "Failed" },
    { user: "Mary", ip: "192.168.1.12", status: "Success" },
    { user: "Peter", ip: "192.168.1.20", status: "Failed" },
    { user: "John", ip: "192.168.1.11", status: "Failed" },
    { user: "Peter", ip: "192.168.1.20", status: "Failed" },
    { user: "David", ip: "192.168.1.15", status: "Success" },
    { user: "John", ip: "192.168.1.11", status: "Failed" },
    { user: "Mary", ip: "192.168.1.12", status: "Success" },
    { user: "Peter", ip: "192.168.1.20", status: "Failed" }
];

function analyzeLogins() {
    const total = loginActivities.length;

    const successful = loginActivities.filter(
        login => login.status === "Success"
    ).length;

    const failed = loginActivities.filter(
        login => login.status === "Failed"
    ).length;

    const ipAttempts = {};

    loginActivities.forEach(login => {
        if (login.status === "Failed") {
            ipAttempts[login.ip] =
                (ipAttempts[login.ip] || 0) + 1;
        }
    });

    const suspiciousIPs = Object.entries(ipAttempts)
        .filter(([ip, attempts]) => attempts >= 3);

    document.getElementById("total").textContent = total;
    document.getElementById("success").textContent = successful;
    document.getElementById("failed").textContent = failed;
    document.getElementById("suspicious").textContent =
        suspiciousIPs.length;

    const results = document.getElementById("results");

    results.innerHTML = `
        <h3>Analysis Results</h3>
        <p>Total login attempts: ${total}</p>
        <p>Successful attempts: ${successful}</p>
        <p>Failed attempts: ${failed}</p>

        <h3>Suspicious IP Addresses</h3>
        ${
            suspiciousIPs.length > 0
                ? suspiciousIPs.map(([ip, attempts]) =>
                    `<p style="color:#f87171">
                        Warning: ${ip} - ${attempts} failed attempts
                    </p>`
                ).join("")
                : "<p>No suspicious IP addresses detected.</p>"
        }
    `;
}

// Add new login records
document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const ip = document.getElementById("ipAddress").value.trim();
        const status = document.getElementById("loginStatus").value;

        const validIP = ip.split(".").length === 4 &&
            ip.split(".").every(part =>
                /^\d+$/.test(part) &&
                Number(part) >= 0 &&
                Number(part) <= 255
            );

        if (!validIP) {
            alert("Please enter a valid IPv4 address.");
            return;
        }

        loginActivities.push({
            user: username,
            ip: ip,
            status: status
        });

        alert("Login record added successfully!");

        this.reset();

        analyzeLogins();
    });

// Analyse login activities
document.getElementById("analyzeBtn")
    .addEventListener("click", analyzeLogins);

// Show initial analysis
analyzeLogins();