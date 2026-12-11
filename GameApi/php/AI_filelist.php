<?php
require_once("user.php");

$file_id = $_GET["file_id"];
$id = $_GET["user_id"];

$lines = user_file_lines($id);

foreach($lines as $line)
{
   if (line_file_id($line)==$file_id)
   {
      $name = line_name($line);
      $contents = get_user_file($id,$file_id);
      echo "$name\n$contents";
   }
}