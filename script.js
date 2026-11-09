const imageinput = document.getElementById('imageinput');
const fileinfo = document.getElementById('fileinfo');

imageinput,addEventListener('change', function () {
    const file = imageinput.file[0];
    fileinfo,innerText = "selected: " + file.name + " (" + Math.round(file.size / 1024) + "KB";
});