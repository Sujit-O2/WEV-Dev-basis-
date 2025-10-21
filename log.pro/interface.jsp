<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Train Reservation System</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"/>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  <style>
    body {
      background: linear-gradient(to right, #c9d6ff, #e2e2e2);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'Segoe UI', sans-serif;
    }

    .card {
      border-radius: 20px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.2);
      padding: 30px;
      background: #fff;
    }

    .btn-custom {
      background: linear-gradient(to right, #00b09b, #96c93d);
      color: #fff;
      font-weight: bold;
      border: none;
      border-radius: 30px;
      padding: 10px 20px;
    }

    .btn-custom:hover {
      background: linear-gradient(to right, #96c93d, #00b09b);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    label {
      font-weight: 500;
    }

    .form-select, .form-control {
      border-radius: 10px;
    }

    #trainDisplay {
      font-weight: bold;
      color: green;
      margin-top: 5px;
    }
  </style>
</head>
<body>

<div class="container">
  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="card">
        <h3 class="text-center mb-4">Train Reservation Form</h3>

        <form>
          <!-- PNR Number Input -->
          <div class="mb-3">
            <label for="pnr" class="form-label">Enter PNR Number</label>
            <input type="text" id="pnr" class="form-control" placeholder="e.g. 12345" required />
            <div id="trainDisplay"></div>
          </div>

          <div class="mb-3">
            <label for="date" class="form-label">Date of Journey</label>
            <input type="date" id="date" class="form-control" required/>
          </div>

          <div class="mb-3">
            <label for="class" class="form-label">Class</label>
            <select id="class" class="form-select">
              <option selected disabled>Choose Class</option>
              <option>Sleeper</option>
              <option>AC 3 Tier</option>
              <option>AC 2 Tier</option>
              <option>First AC</option>
            </select>
          </div>

          <div class="mb-3">
            <label for="name" class="form-label">Passenger Name</label>
            <input type="text" id="name" class="form-control" placeholder="Enter your full name" required/>
          </div>

          <div class="mb-3">
            <label for="age" class="form-label">Age</label>
            <input type="number" id="age" class="form-control" placeholder="Enter your age" required/>
          </div>

          <div class="mb-3">
            <label for="gender" class="form-label">Gender</label>
            <select id="gender" class="form-select">
              <option selected disabled>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div class="d-grid mt-4">
            <button type="submit" class="btn btn-custom">Reserve Ticket</button>
          </div>
        </form>

      </div>
    </div>
  </div>
</div>

<!-- JS to map PNR to Train Name -->
<script>
  const pnrInput = document.getElementById('pnr');
  const trainDisplay = document.getElementById('trainDisplay');

  const pnrMap = {
    '12345': 'Rajdhani Express',
    '67890': 'Shatabdi Express',
    '54321': 'Duronto Express',
    '98765': 'Garib Rath'
  };

  pnrInput.addEventListener('input', function () {
    const trainName = pnrMap[pnrInput.value.trim()];
    if (trainName) {
      trainDisplay.textContent = "Train Name: " + trainName;
    } else {
      trainDisplay.textContent = "";
    }
  });
</script>

</body>
</html>
