<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Online Train Reservation</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"/>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

  <style>
    body {
      background: linear-gradient(to right, #74ebd5, #9face6);
      height: 100vh;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .page-title {
      text-align: center;
      color: white;
      font-size: 36px;
      font-weight: bold;
      margin-top: 40px;
      text-shadow: 1px 1px 3px rgba(0,0,0,0.3);
    }

    .box {
      width: 500px;
      min-height: 550px;
      padding: 50px;
      background-color: white;
      border-radius: 15px;
      box-shadow: 0 15px 25px rgba(0, 0, 0, 0.2);
      animation: fadeIn 0.5s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        transform: translateY(30px);
        opacity: 0;
      }
      to {
        transform: translateY(0px);
        opacity: 1;
      }
    }

    h1 {
      font-weight: 600;
      color: #333;
    }

    .form-control {
      border-radius: 10px;
      padding: 12px;
      font-size: 16px;
    }

    .btn-primary,
    .btn-outline-secondary {
      border-radius: 10px;
      font-weight: bold;
      padding: 10px;
    }

    .btn-primary:hover {
      background-color: #0044cc;
    }

    .btn-outline-secondary:hover {
      background-color: #ddd;
    }

    .hr-divider {
      width: 50px;
      height: 4px;
      background-color: #0d6efd;
      margin: 0 auto 20px;
      border-radius: 2px;
    }
  </style>
</head>
<body>

  <div class="page-title">Online Train Reservation System</div>


  <div class="container d-flex justify-content-center align-items-center" style="height: 80vh;">
    <div class="box">
      <form action="">
        <div class="text-center mb-4">
          <h1>LOGIN</h1>
          <div class="hr-divider"></div>
        </div>

        <div class="mb-4">
          <input type="text" class="form-control" name="uname" placeholder="Username" />
        </div>
        <div class="mb-4">
          <input type="password" class="form-control" name="pass" placeholder="Password" />
        </div>

        <div class="d-grid mb-3">
          <input type="submit" class="btn btn-primary" value="Login" />
        </div>

        <div class="text-center">
          <p>Don't have an account?</p>
          <a href="signup.jsp" class="btn btn-outline-secondary">Sign Up</a>
        </div>
      </form>
    </div>
  </div>
</body>
</html>
