<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Train Reservation System</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"/>
  <style>
    body {
      font-family: 'Segoe UI', sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f4f6f9;
    }

    .hero {
      background-image: url('https://images.unsplash.com/photo-1587049352849-3c3170d8122e?auto=format&fit=crop&w=1350&q=80');
      background-size: cover;
      background-position: center;
      color: white;
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 40px;
      position: relative;
    }

    .hero::after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero h1 {
      font-size: 3rem;
      font-weight: bold;
    }

    .btn-group-custom .btn {
      margin: 10px;
      padding: 12px 30px;
      border-radius: 30px;
      font-weight: bold;
      transition: 0.3s ease;
    }

    .btn-login {
      background-color: #1abc9c;
      color: white;
    }

    .btn-signup {
      background-color: #f39c12;
      color: white;
    }

    .btn-admin {
      background-color: #e74c3c;
      color: white;
    }

    .btn:hover {
      opacity: 0.9;
      transform: scale(1.05);
    }

    .info-section {
      padding: 60px 20px;
      background-color: white;
    }

    .info-card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }

    .info-card:hover {
      transform: translateY(-5px);
    }

    .info-card img {
      width: 80px;
      margin-bottom: 20px;
    }

    .info-card h4 {
      font-weight: bold;
      margin-bottom: 10px;
    }

    .info-card p {
      color: #666;
    }
  </style>
</head>
<body>

<!-- Hero Section -->
<section class="hero">
  <div class="hero-content">
    <h1>Welcome to Indian Train Reservation System</h1>
    <p class="mt-3">Fast | Reliable | Secure</p>
    <div class="btn-group-custom mt-4">
      <a href="login.jsp" class="btn btn-login">Login</a>
      <a href="signup.jsp" class="btn btn-signup">Sign Up</a>
      <a href="admin.jsp" class="btn btn-admin">Admin Panel</a>
    </div>
  </div>
</section>

<!-- Services Section -->
<section class="info-section">
  <div class="container">
    <div class="text-center mb-5">
      <h2 class="fw-bold">Our Services</h2>
      <p class="text-muted">Check availability, track your train, and manage your booking seamlessly.</p>
    </div>
    <div class="row text-center">
      <div class="col-md-4 mb-4">
        <div class="card info-card p-4">
          <img src="https://cdn-icons-png.flaticon.com/512/2972/2972507.png" alt="Train Timing" />
          <h4>Train Timings</h4>
          <p>Check real-time train schedules and running status easily.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card info-card p-4">
          <img src="https://cdn-icons-png.flaticon.com/512/2936/2936755.png" alt="Seat Availability" />
          <h4>Seat Availability</h4>
          <p>Search available seats by class, train, and date instantly.</p>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card info-card p-4">
          <img src="https://cdn-icons-png.flaticon.com/512/891/891419.png" alt="PNR Status" />
          <h4>PNR Status</h4>
          <p>Track your reservation status anytime with your PNR number.</p>
        </div>
      </div>
    </div>
  </div>
</section>

</body>
</html>
