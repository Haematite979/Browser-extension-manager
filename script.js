const activeButton = document.querySelector(".active");
const inactiveButton = document.querySelector(".inactive");
const allButton = document.querySelector("#all");
const theme = document.querySelector(".toggle"); 

function sort1(params) {
    document.getElementById('inactive').style.display = 'none';
}
activeButton.addEventListener('click', sort1, setTimeout(100), setInterval(100));

function sort2(params) {
    document.getElementById('active').style.display = 'none';
}
inactiveButton.addEventListener('click', sort2);

function sortAll(params) {
    document.getElementById('active').style.display = "block";
    document.getElementById('inactive').style.display = "block";
}
allButton.addEventListener('click', sortAll);

function changeTheme(params) {
    document.querySelector('body').style.background = "hsl(217, 61%, 90%)";
    document.querySelectorAll('.name').forEach(function(el) {
        el.style.color = "hsl(227, 75%, 14%)";
    });
    document.querySelectorAll('.description').forEach(function (el) {
        el.style.color  = "hsl(227, 75%, 14%)";
     });
    document.querySelectorAll('.box').forEach(function(el) {
        el.style.background = "hsl(0, 0%, 93%)";
    });
    document.querySelectorAll('button')
    .forEach(function(el) {
        el.style.background = "hsl(225, 100%, 98%)";
        el.style.color = "hsl(227, 75%, 14%)";
        el.style.border = "1px solid hsl(227, 75%, 14%)";
    });
    document.querySelector('.strip').style.background = "hsl(225, 100%, 98%)";
    document.querySelector('.list-name').style.color = "hsl(227, 75%, 14%)";
    document.querySelector('.toggle').style.background = 'hsl(225, 100%, 98%)';
    document.querySelector('.toggle')

}
theme.addEventListener('click', changeTheme); 