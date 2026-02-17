<?php
include "db_connect.php";

$username = $_POST['username'];
$password = $_POST['password'];

$sql = "INSERT INTO users(username,password)
VALUES('$username','$password')";

if(mysqli_query($conn,$sql)){
    echo "Registered Successfully <br><a href='index.html'>Go to Login</a>";
} else {
    echo "Error";
}
?>
