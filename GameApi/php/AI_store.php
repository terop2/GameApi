<?php
require_once("user.php");
$script = $_POST["script"];
$name = $_POST["name"];
$id = $_POST["user_id"];

error_log("Debug: " . $name . " " . $id);
user_file_store_script($id,$name,$script);