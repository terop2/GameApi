var agent = navigator.userAgent;
var mobile = false;
if (agent.indexOf("Mobile") != -1) mobile = true;

if (!crossOriginIsolated) {
    console.log("NOT CROSSORIGIN ISOLATED => running in lowmem/nothreads mode");
    console.log("Your web server needs the following configuration(usually .htaccess) to get gameapi builder animations working:");
    console.log("Header set Access-Control-Allow-Origin https://meshpage.org");
console.log("Header set Cross-Origin-Embedder-Policy \"require-corp\"");
console.log("Header set Cross-Origin-Resource-Policy \"same-site\"");
console.log("Header set Cross-Origin-Opener-Policy \"same-origin\"");
console.log("Header set Access-Control-Allow-Headers \"Range\"");
console.log("NOTE: you should change https://meshpage.org to your own web hosting location");

    console.log("ADDITIONAL INFO: Your document should have in php the following line:");
    console.log("   header(\"Cross-Origin-Opener-Policy: same-origin\");");

    
}
var pretag = document.getElementById("gameapi_script");
var data = pretag.innerHTML;
var pretag2 = document.getElementById("gameapi_modificationdate");
var prefiletag = document.getElementById("file");
var prefilename = document.getElementById("filename");
var prefiletag2 = document.getElementById("file2");
var prefilename2 = document.getElementById("filename2");
var data2 = pretag2.innerHTML.trim();
var lines = data.split("\n");
var lines2 = "";
for(var i = 0;i<lines.length;i++) {
    lines2 = lines2.concat(lines[i].trim()+"@");
}
var data4 = lines2.replace(/\t/g,"");
var canv = document.getElementById("canvas");
var hom = document.getElementById("homepage");
var hom2 = hom.innerHTML;
var dpr = window.devicePixelRatio || 2;
if (mobile) dpr = 1;
window.Module = {
    onStartup : function() { check_em()(); },
    canvas : canv,
    arguments : [ "--size", (800*dpr).toString(), (600*dpr).toString(), "--code", data4, "--homepage", hom2, "--href", window.location.href, "--deploy"],
    print : (function() { return function(text) { console.log(text); } })(),
};
window.Module.locateFile = function(path) { return "engine/" + path+"?"+data2; }

canv.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
});
canv.addEventListener("webglcontextrestored", (event) => {
    location.replace(location.href);
});

var g_emscripten_running = false;
function load_file()
{
    if (prefiletag) {
        var filename = prefilename.innerText;
        var data3 = atob(prefiletag.innerText);
       var filename2 = prefilename2.innerText;
        var data4 = atob(prefiletag2.innerText);

                                                                         
           try {
               Module.ccall("set_integer", null, ["number", "number"], [2,data3.length], { async:true });
               Module.ccall("set_string", null, ["number", "string"], [1,filename] , { async:true });
               Module.ccall("set_string", null, ["number", "string"], [2,data3], { async:true });

               Module.ccall("set_integer", null, ["number", "number"], [2,data4.length], { async:true });
               Module.ccall("set_string", null, ["number", "string"], [1,filename2], { async:true });
               Module.ccall("set_string", null, ["number", "string"], [2,data4], { async:true });
           } catch(e) {
             console.log(e);
           }
    }
}

var g_check_em_timeout = null;
var g_ready_bit=0; // THIS WILL BE CHANGED BY C++ SIDE                                                                                                  
let warn_brotli = false;
function check_em() {
    return function() {
        g_emscripten_running = true;
        if (g_check_em_timeout != null)
            clearTimeout(g_check_em_timeout);
        g_check_em_timeout = null;

        //resize_event2(wd,hd,delta_x,delta_y,container_width,container_height,enable_debug_border)(null);
        load_file();
	
	const entries = performance.getEntriesByType("resource");
	for (const e of entries) {
	    var name = e.name.split('?')[0];
	    if (name.endsWith(".wasm")) {
		if (e.decodedBodySize > e.encodedBodySize * 1.2) {
		} else {
		    if (!warn_brotli) {
		        console.warn("Brotli might not be enabled => loading 3d engine will be slower than what would be possible if brotli is enabled.");
			warn_brotli = true;
			}
		}
	    }
	}
    }
}

function module_deps() {
    if (Module && g_ready_bit==1) {

    var el = document.getElementById("iframe");
    var el2 = document.getElementById("canvas");
    var c = document.getElementById("container");
	
    let rect = el2.getBoundingClientRect();
    let wd = rect.width;
	let hd = rect.height;
	try {
	Module.ccall('set_aspect', null, ['number','number'], [16,9], {async:true});
	} catch(e) { console.log(e); }
	try {
    Module.ccall("set_resize_event", null, ["number", "number"], [wd,hd], {async:true});
	} catch(e) { console.log(e); }
    var c = document.getElementById("container");
    var el2 = document.getElementById("canvas");
        var dpr = window.devicePixelRatio || 2;
	if (mobile) dpr = 1;
	c.style.width = (wd)*dpr;
	c.style.height = (hd)*dpr;
        c.width = (wd)*dpr;
        c.height = (hd)*dpr;
	el2.width=(wd)*dpr;
	el2.height=(hd)*dpr;
	
	try {
	    Module.ccall('set_meshpage_landscape', null, ['number'], [1], {async:true});
	    Module.ccall('set_deploy_scale_matrix', null, ['number'], [1], {async:true});
	} catch(e) { console.log(e); }

    var el = document.getElementById("iframe");
    var el2 = document.getElementById("canvas");
    var c = document.getElementById("container");
	} else {
	    setTimeout(function() {module_deps() },1);
	}
}

function android_orientationchange()
{
   var el = document.getElementById("iframe");
   var el2 = document.getElementById("canvas");
   if (screen.orientation.type.startsWith("landscape")) {
     document.documentElement.requestFullscreen({ navigationUI: "hide"});
     el2.style.transform="rotate(0deg)";
       el2.style.transform_origin="top left";

	el2.style.position="absolute";
	el2.style.width="94.5vw"; 
	el2.style.height="96.5vh";
	el2.style.object_fit="contain";
	el2.style.aspect_ratio="16/9";
	el2.style.top="1px";
	el2.style.left="1px";
  	el2.style.zIndex="10";

       
     Module.ccall('set_meshpage_landscape', null, ['number'], [0], {async:true});
	
   } else {
     document.documentElement.requestFullscreen({ });
    el2.style.transform="translate(76%,0px) scale(1.0,1.5) rotate(90deg)";
    el2.style.transformOrigin="top left";
     Module.ccall('set_meshpage_landscape', null, ['number'], [1], {async:true});

       el2.style.width="63.5vh"; 
       el2.style.height="96.5vw"; 
   el2.style.left="-3.5%"; // "-61.0%";
   el2.style.top="1px";

       
   }
	  
}

function set_mobile_landscape_mode()
{    
    var el = document.getElementById("iframe");
    var el2 = document.getElementById("canvas");
    var c = document.getElementById("container");
    el2.style.position="fixed";
    el2.style.z_index="10";
    el2.style.transform="translate(76%,0px) scale(1.0,1.5) rotate(90deg)";
    el2.style.transformOrigin="top left";
    
    el2.top="100vw";
    
    el2.style.width="350px";
    el2.style.left="40px";
    el2.style.height="300px";
    el2.width="800px";
    el2.height="600px";
    setTimeout(function() { module_deps() },1);

   screen.orientation.addEventListener("change", () => {
      android_orientationchange();
   });

    
}


function check_emscripten_running()
{
    //console.log("HEP");
    var canv = document.getElementById("canvas");
    if (Module) {
        Module['onStartup'] = check_em();
    g_check_em_timeout = setTimeout(function() {
            console.log("waiting for emscripten startup..");
            if (g_ready_bit==1) {
                console.log("onRuntimeInitialized didn't trigger in time"); check_em()(); } },1000);
    } else {
        setTimeout(function() { check_emscripten_running() }, 100);
    }
}
function check_if_emscripten_running()
{
    //console.log("FOO");
    setTimeout(function() { check_emscripten_running() },100);
}
function load_emscripten()
{
    var agent = navigator.userAgent;
    var mobile = false;
    var firefox = false;
    var idx = 0;
    if (agent.indexOf("Mobile") != -1) mobile = true;
    if ((idx=agent.indexOf("Firefox")) != -1) firefox = true;

    var src = "engine/engine_highmem.js?"+data2;
    var vstr = agent.substring(idx+8);
    var vnum = parseInt(vstr);

    if (firefox && vnum<=78)
        src="engine/engine_nothreads_highmem.js?" + data2;
    else if (firefox) src="engine/engine_highmem.js?" + data2;
    if (mobile) src="engine/engine_highmem.js?"+data2;
    if (!crossOriginIsolated && !mobile) src="engine/engine_nothreads_highmem.js?"+data2;
    var script = document.createElement("script");
    script.setAttribute("id","ourscript");
    script.setAttribute("src", src);
    document.getElementsByTagName("head")[0].appendChild(script);

    if (mobile&&is_landscape)
    {
	set_mobile_landscape_mode();
    }
}
load_emscripten();
                                                                        
check_if_emscripten_running();
