//base de datos simulada
let tasks=[]



//funcuon para renderizar 

const renderTasks=()=>{
    const containerTasks=document.querySelector("#tasks")
    containerTasks.innerHTML=""
    tasks.forEach((el)=>{
        const div=document.createElement("div")
        div.className="task" + (el.done?"done":"")
        div.innerHTML=`
        <span>${el.text}</span>
        <div>
        <button onclik="toggleDone(${el.id})">☑</button>
        <button onclik="editTask(${el.id})">🖍️</button>
        <button onclik="deleteTask(${el.id})">🗑️</button>
        </div>
        `
        containerTasks.appendChild(div)
    })

}

//creando funcion para agregar tarea
const addTask=()=>{
    const input= document.querySelector("#taskInput")
    //validacion para evitar espacios(
    const cleanText=input.value.trim()
    if (cleanText=="") return alert("escribe una tarea delincuente")

const newTask={
    id: Date.now(),
    text: cleanText,
    done: false}
tasks = [...tasks,newTask]
input.value=""
renderTasks()

}




const toggleDone=(id)=>{
    tasks=tasks.map(el=>
        el.id === id?{...el,done:!el.done}:el
    )
    renderTasks()
}