<?php

?>

<html>
<head>
<style>
body {
    margin: 0;
    font-family: Arial;
}

.container {
    display: flex;
}

.sidebar {
    width: 220px;
    background: #eeeeee;
    height: 100vh;
    padding: 15px;
    box-sizing: border-box;
}

.sidebar a {
    display: block;
    padding: 10px;
    color: #333;
    text-decoration: none;
}

.sidebar a:hover {
    background: #cccccc;
}

.content {
    padding: 20px;
}
</style>
</head>
<body>
<script>
var user_id = localStorage.getItem("user_id");
console.log(user_id);
console.log("Type:", typeof user_id);
console.log("Is null:", user_id === null);
console.log("Condition:", typeof user_id === 'undefined' || user_id === null);
if (typeof user_id==='undefined' || user_id===null || user_id=="null")
{
  console.log("NULL");
  user_id = "<?php require_once('user.php'); echo get_stored_user_id(); ?>";
}
console.log(user_id);
localStorage.setItem("user_id",user_id);
</script>
<div class="container">
  <nav id="sidebar" class="sidebar">
  </nav>
    <script>
      fetch("AI_userlist.php?user_id=" + user_id).then(response => response.text()).then(html => { document.getElementById("sidebar").innerHTML = html; });
    </script>
  <main class="content">
<form action="https://meshpage.org/AI_submit/display.php" method="POST" onsubmit="return replaceNewlines()">
Give a name for your script:<p>
<input type="text" name="name" id="name"/><p>
Copy-paste the script from claude AI to the textbox below:<p>
<textarea cols="80" rows="25" name="script" id="script"></textarea>
<input type="hidden" name="script2" id="script2">
<p>
<button type="submit">Submit</button>
</form>
</main>
</div>
<script>



function replaceNewlines()
{
	let el = document.getElementById("script");
	let el2 = document.getElementById("script2");
	el2.value = el.value.replace(/\r?\n/g, "@");
	return true;
}
window.user_file_list_click = async function(file_id)
{
   console.log(file_id);
   let response = await fetch("AI_filelist.php?file_id=" + file_id.trim()+"&user_id=" + user_id);
   console.log(response);
   let result = await response.text();
   console.log(result);
   let name = result.split("\n")[0];
   let rest = result.split("\n").slice(1).join("\n");
   console.log(name);
   var n = document.getElementById("name");
   n.value=name;
   var s = document.getElementById("script");
   s.value=rest.replace(/@/g,"\n").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,"");
}

</script>

</body>
</html>