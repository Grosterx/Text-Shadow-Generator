function cssShadow({
    font_size,
    offset_x,
    offset_y,
    blur,
    opacity,
    color,
    rgba
}) {
    let cssStyles = offset_x + 'px ' + offset_y + 'px ' + blur + 'px ' + rgba;
    $('h1').css('text-shadow', cssStyles);
    $('h1').css('font-size', font_size + 'px'); 
    $('#resultHex').val('background-color: ' + color + ';\nopacity: ' + opacity + ';\nfont-size: ' + font_size + 'px;');
    $('#resultRgba').val('text-shadow: ' + offset_x + 'px ' + offset_y + 'px ' + blur + 'px ' + rgba + ';\nfont-size: ' + font_size + 'px;');
}

$(document).ready(function() {
    $('#font_size').val(localStorage.getItem('font_size') || 40);
    $('#offset_x').val(localStorage.getItem('offset_x') || 4);
    $('#offset_y').val(localStorage.getItem('offset_y') || -1);
    $('#blur').val(localStorage.getItem('blur') || 0);
    $('#color').val(localStorage.getItem('color') || '#0000ff');
    $('#opacity').val(localStorage.getItem('opacity') || 1);
    $('#textInput').val(localStorage.getItem('textInput') || 'TEXT');
    let font_size = parseInt($('#font_size').val()) || 40; 
    let offset_x = parseInt($('#offset_x').val()) || 4;     
    let offset_y = parseInt($('#offset_y').val()) || -1;    
    let blur = parseInt($('#blur').val()) || 0;             
    let opacity = parseFloat($('#opacity').val()) || 1;     
    let color = $('#color').val() || '#0000ff';             
    let red16 = color.slice(1, 3);      
    let green16 = color.slice(3, 5);    
    let blue16 = color.slice(5, 7);      
    let red10 = parseInt(red16, 16);     
    let green10 = parseInt(green16, 16); 
    let blue10 = parseInt(blue16, 16);   
    let rgba = 'rgba(' + red10 + ', ' + green10 + ', ' + blue10 + ', ' + opacity + ')'; 
    cssShadow({
        font_size: font_size,
        offset_x: offset_x,
        offset_y: offset_y,
        blur: blur,
        opacity: opacity,
        color: color,
        rgba: rgba
    });
    let text = $('#textInput').val() || 'TEXT';
    $('h1').text(text);
});

$(document).on('input change', 'input', function() {
    let font_size = parseInt($('#font_size').val()) || 40; 
    let offset_x = parseInt($('#offset_x').val()) || 4;     
    let offset_y = parseInt($('#offset_y').val()) || -1;    
    let blur = parseInt($('#blur').val()) || 0;             
    let opacity = parseFloat($('#opacity').val()) || 1;     
    let color = $('#color').val() || '#ff0000';             
    let red16 = color.slice(1, 3);      
    let green16 = color.slice(3, 5);    
    let blue16 = color.slice(5, 7);      
    let red10 = parseInt(red16, 16);     
    let green10 = parseInt(green16, 16); 
    let blue10 = parseInt(blue16, 16);   
    let rgba = 'rgba(' + red10 + ', ' + green10 + ', ' + blue10 + ', ' + opacity + ')'; 
    let text = $('#textInput').val() || 'TEXT';
    $('h1').text(text);
    
    cssShadow({
        font_size: font_size,
        offset_x: offset_x,
        offset_y: offset_y,
        blur: blur,
        opacity: opacity,
        color: color,
        rgba: rgba
    });
    localStorage.setItem('font_size', font_size);
    localStorage.setItem('offset_x', offset_x);
    localStorage.setItem('offset_y', offset_y);
    localStorage.setItem('blur', blur);
    localStorage.setItem('color', color);
    localStorage.setItem('opacity', opacity);
    localStorage.setItem('textInput', text);
});

$('#copyBtn').on('click', function() {
    const css = $('#resultRgba').val();
    navigator.clipboard.writeText(css).then(() => {
        alert('CSS скопирован!');
    }).catch(err => {
        console.error('Ошибка копирования:', err);
    });
});
$('#resetBtn').on('click', function() {
    $('#font_size').val(40);
    $('#offset_x').val(4);
    $('#offset_y').val(-1);
    $('#blur').val(0);
    $('#blurMultiplier').val(1); 
    $('#color').val('#0000ff');
    $('#opacity').val(1);
    $('#textInput').val('TEXT');
    cssShadow();
    localStorage.clear();
});
let isDark = localStorage.getItem('isDark') === 'true';
if (isDark) {
    $('body').addClass('dark');
    $('#themeBtn').text('Светлая тема');
}

$('#themeBtn').on('click', function() {
    isDark = !isDark;
    $('body').toggleClass('dark');
    $(this).text(isDark ? 'Светлая тема' : 'Тёмная тема');
    localStorage.setItem('isDark', isDark);
});