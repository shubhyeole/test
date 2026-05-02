
// async function submitEmployeeForm(event) {
//     event.preventDefault(); // prevent default form submission

//     // Collect form data
//     const employee = {
//         id: document.getElementById("id")?.value || null,
//         name: document.getElementById("name").value,
//         address: document.getElementById("address").value,
//         salary: parseFloat(document.getElementById("salary").value)
//     };

//     try {
//         const response = await fetch("http://localhost:8081/my-app/api/employees/", 
//             {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(employee)
//         }
//     );

//         if (response.ok) {
//             const result = await response.json();
//             alert("Employee saved successfully! ✅\nID: " + result.id);
//         } else {
//             const errorText = await response.text();
//             alert("Error ❌: " + errorText);
//         }
//     } catch (error) {
//         console.error("Request failed:", error);
//         alert("Something went wrong while sending data!");
//     }
// }


async function submitEmployeeForm(event) {
    event.preventDefault();

    const employee = {
        name: document.getElementById("name").value,
        address: document.getElementById("address").value,
        salary: parseFloat(document.getElementById("salary").value)
    };

    try {
        const response = await fetch("http://localhost:8081/my-app/save", {
    method: "POST",
    body: JSON.stringify(employee)
});


        if (response.ok) {
            const result = await response.json();
            alert("Employee saved successfully! ✅");
        } else {
            alert("Error ❌: " + response.status);
        }
    } catch (error) {
        console.error("Request failed:", error);
    }
}
