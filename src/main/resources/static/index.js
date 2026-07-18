




var users = [
    {
        "name" : "john doe",
        "gender" : "Male",
        "img" : "john.png"
    },
    {
        "name" : "jane doe",
        "gender" : "dawg",
        "img" : "jane.png"
    }
]

var id = 0;

function Toggleuser(){
    id = (id + 1)%2
    // get the elements

    // 1: image
    var userImage = document.getElementById("user-image");
    userImage.src = users[id].img;

    // 2: name
    var userName = document.getElementById("user-name");
    userName.innerHTML = users[id].name;

    // 3: gender
    var userGender = document.getElementById("user-gender");
    userGender.innerHTML = "Gender: " + users[id].gender;

}