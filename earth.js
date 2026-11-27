var gl;
var points = [];
var indices = [];
var colors = [];

var theta = 0.0;
var thetaLoc;

window.onload = function init() {
    var canvas = document.getElementById("gl-canvas");
    gl = canvas.getContext("webgl");

    if (!gl) {
        alert("WebGL isn't available");
        return;
    }

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.enable(gl.DEPTH_TEST);

    makeSphere();

    var program = initShaders();
    gl.useProgram(program);

    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER,
        new Float32Array(points), gl.STATIC_DRAW);

    var vPosition = gl.getAttribLocation(program, "vPosition");
    gl.vertexAttribPointer(vPosition, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(vPosition);

    var iBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuffer);

    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,
        new Uint16Array(indices), gl.STATIC_DRAW);

    var cBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, cBuffer);

    gl.bufferData(gl.ARRAY_BUFFER,
        new Float32Array(colors), gl.STATIC_DRAW);

    var vColor = gl.getAttribLocation(program, "vColor");

    gl.vertexAttribPointer(vColor, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(vColor);

    thetaLoc = gl.getUniformLocation(program, "theta");

    render();
};


function makeSphere() {
    for (var lat = -90; lat <= 90; lat += 2) {
        for (var lon = -180; lon <= 180; lon += 2) {
            var u = lat * Math.PI / 180;
            var v = lon * Math.PI / 180;

            var h = getHeight(lat, lon);
            var r = 0.8 + h * 0.000005;

            var x = r * Math.cos(u) * Math.cos(v);
            var y = r * Math.sin(u);
            var z = r * Math.cos(u) * Math.sin(v);

            points.push(x, y, z);

            if (h < -3000) {
                colors.push(0.1, 0.25, 0.55);
            }
            else if (h <= 0) {
                colors.push(0.2, 0.4, 0.7);
            }
            else if (h < 1000) {
                colors.push(0.25, 0.55, 0.25);
            }
            else if (h < 3000) {
                colors.push(0.6, 0.45, 0.3);
            }
            else {
                colors.push(0.95, 0.95, 0.95);
            }
        }
    }

    for (var i = 0; i < 90; i++) {
        for (var j = 0; j < 180; j++) {
            var a = i * 181 + j;
            var b = a + 1;
            var c = a + 181;
            var d = c + 1;

            indices.push(a, c, b);
            indices.push(b, c, d);
        }
    }
}


function initShaders() {
    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader,
        document.getElementById("vertex-shader").textContent);
    gl.compileShader(vertexShader);

    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader,
        document.getElementById("fragment-shader").textContent);
    gl.compileShader(fragmentShader);

    var program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    return program;
}

function render() {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    theta += 0.01;
    gl.uniform1f(thetaLoc, theta);

    gl.drawElements(gl.TRIANGLES, indices.length,
        gl.UNSIGNED_SHORT, 0);

    requestAnimationFrame(render);
}

function getHeight(lat, lon) {
    var i = (lat + 90) / 2;
    var j = (lon + 180) / 2;

    return heights[i][j];
}