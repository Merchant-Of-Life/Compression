const imageinput = document.getElementById('imageinput');
const fileinfo = document.getElementById('fileinfo');
const preview = document.getElementById('preview');

const qualitySlide= doucment.getElementById('quilitySlider');
const qualityValue= doument.getElementById('qualityValue');

const compressbtn = document.getElementById('compressbtn');
const compressedPreview = document.getElementById('compressedPreview');
const compressedInfo = document.getElementById('compressedInfo');

imageinput.addEventListener('change', function () {
    const file = imageinput.files[0];
    fileinfo.innerText = "selected: " + file.name + " (" + Math.round(file.size / 1024) + "KB";
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
});
    qualitySlide.addEventListener('input', function () {
    qualityValue.innerText = qualitySlide.value;
});
compressbtn.addEventListener('click', function () {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = preview.naturalWidth;
    canvas.height = preview.naturalheight;
    ctx.drawImage(preview, 0, 0);

    const quality = qualitySlide.value /100;

    canvas,toblob(function (blob) {
        compressedPreview.src = URL.createObjectURL(blob);
        compressedPreview.style.display = 'block';

    const newSizeKB = Math.round(blob.size / 1024);
    
    compressedInfo.innerText = "compressed Size: " + newSizeKB + " KB (" + qualitySlide.value + "% Quality)";
    }, 'image/jpeg', quality);
});