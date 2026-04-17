<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

    <style>
    body {
        margin: 0;
        padding: 20px;
        font-family: Arial, sans-serif;
        background: linear-gradient(135deg, #4facfe, #00f2fe);
    }

    h1 {
        text-align: center;
        color: white;
        margin-bottom: 20px;
    }

    .con {
        display: flex;
        gap: 40px;
        justify-content: center;
        align-items: flex-start;
        flex-wrap: wrap;
    }

    form {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    margin-bottom: 20px;
    width: 260px;
}

input {
    width: 100%;
    padding: 10px;
    margin: 8px 0;
    border: 1px solid #ccc;
    border-radius: 8px;
    outline: none;
    box-sizing: border-box; /* fixes uneven spacing */
}

    input:focus {
        border-color: #4facfe;
        box-shadow: 0 0 5px rgba(79, 172, 254, 0.5);
    }

    input[type="submit"] {
        background: #4facfe;
        color: white;
        font-weight: bold;
        border: none;
        cursor: pointer;
    }

    input[type="submit"]:hover {
        background: #00c6ff;
    }

    table {
        border-collapse: collapse;
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        min-width: 700px;
    }

    th, td {
        padding: 12px;
        text-align: center;
    }

    th {
        background: #4facfe;
        color: white;
    }

    tr:nth-child(even) {
        background: #f2f2f2;
    }

    tr:hover {
        background: #e6f7ff;
    }

    button {
        display: block;
        margin: 30px auto;
        padding: 10px 20px;
        border: none;
        border-radius: 8px;
        background: #ff4d4d;
        color: white;
        font-weight: bold;
        cursor: pointer;
        transition: 0.3s;
    }

    button:hover {
        background: #cc0000;
    }

    hr {
        margin-top: 40px;
        border: none;
        height: 1px;
        background: #ddd;
    }
</style>

</head>
<body>
    <h1>HOME PAGE</h1>
    
    <div class="con" style="display: flex;">
        <div>
            <form id="formBooking">
                <input type="text" id="fname" name="fname" placeholder="Firstname"><br>
                <input type="text" id="lname" name="lname" placeholder="Lastname"><br>
                <input type="date" id="ci" name="ci"><br>
                <input type="date" id="co" name="co"><br>
                <input type="text" id="an" name="an" placeholder="Additional Needs"><br>
                <input type="submit" value="Submit">
            </form>
            <br>

        <form id="displayData">
            <input type="number" id="bookingID" placeholder="Input booking ID">
            <input type="submit" value="Display Info">
        </form>
        <button onclick="showAll()">Show All Bookings</button>
        </div>
        <div style="margin-left: 100px;">
            <table>
    <thead>
        <tr>
            <th>Booking ID</th>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Total Price</th>
            <th>Deposit Paid</th>
            <th>Checkin</th>
            <th>Checkout</th>
            <th>Additional Needs</th>
            <th>Action</th>
        </tr>
    </thead>
    <tbody id="tbody"></tbody>
</table>
        </div>
    </div>
    <hr>
    <button id="logout">Logout</button>
</body>
    <script src="../assets/js/axios.min.js"></script>
    <script src="../assets/js/home.js"></script>
</html>