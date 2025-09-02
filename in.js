const  arr=[];
const form=document.querySelector("#form")
form.addEventListener("submit",function(e){
    e.preventDefault()
    document.querySelector("#user").value
    document.querySelector("#last").value
    document.querySelector("#phone").value
    document.querySelector("#age").value
    arr.push(document.querySelector("#user").value)
    arr.push(document.querySelector("#last").value)
    arr.push(document.querySelector("#phone").value)
    arr.push(document.querySelector("#age").value)
    console.log(arr);
}
)
