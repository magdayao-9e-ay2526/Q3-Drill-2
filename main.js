//write the function to get the circle area
function circleArea(){
    var radius = document.getElementById("Radius").value;
    var area = Math.PI*(radius**2);
    document.getElementById("Circle area").value = area;
}