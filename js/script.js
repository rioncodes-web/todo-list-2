let todoHeadinput   = document.querySelector('.todoHeadinput')
let allsingleTodo   = document.querySelector('.allsingleTodo')
let error           = document.querySelector('.error')
let totalTodo       = document.querySelector('.totalTodo')
let doneTodo        = document.querySelector('.doneTodo')


let totalTodoNo = 0
totalTodo.innerHTML = totalTodoNo

let doneTodoNo = 0
doneTodo.innerHTML = doneTodoNo


let handleTodoAdd = ()=>{
    if(!todoHeadinput.value){
        error.innerHTML = 'add a task'
    }else{
        totalTodoNo++
        totalTodo.innerHTML = totalTodoNo

        // -------- create tag ----------

        let singleTodo = document.createElement('div')
        let singleTodoInput = document.createElement('input')
        let editBtn = document.createElement('button')
        let doneBtn = document.createElement('button')
        let dltBtn  = document.createElement('button')

        // ------ make child ------
        allsingleTodo.appendChild(singleTodo)
        singleTodo.appendChild(singleTodoInput)
        singleTodo.appendChild(editBtn)
        singleTodo.appendChild(doneBtn)
        singleTodo.appendChild(dltBtn)

        // -------- add class -----

        singleTodo.classList.add('singleTodo')
        singleTodoInput.classList.add('singleTodoInput')
        editBtn.classList.add('editBtn')
        doneBtn.classList.add('doneBtn')
        dltBtn.classList.add('dltBtn')

        // ------- add content ------

        editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>'
        doneBtn.innerHTML = '<i class="fa-regular fa-circle-check"></i>'
        dltBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'

        // ------- input value ------

        singleTodoInput.value = todoHeadinput.value
        todoHeadinput.value = ''

        // ------ set attribute --------
        singleTodoInput.setAttribute('readonly' , 'readonly')

        // ------ delete button -----
        dltBtn.addEventListener('click',()=>{
            totalTodoNo--
            totalTodo.innerHTML = totalTodoNo

            singleTodo.remove()

            if(singleTodo.classList[1]){
                doneTodoNo--
                doneTodo.innerHTML = doneTodoNo
            }

            
        })

        // ------ edit btn -------
        editBtn.addEventListener('click',()=>{
            editBtn.classList.toggle('edit')

            if(editBtn.classList[1] == 'edit'){
                singleTodoInput.removeAttribute('readonly' , 'readonly')
                editBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i>'
                editBtn.style = 'background:green'
            }else{
                editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>'
                singleTodoInput.setAttribute('readonly' , 'readonly')
                editBtn.style = 'background:pink'
            }
        })

        // -- -------- done btn -------
        doneBtn.addEventListener('click',()=>{
            doneTodoNo++
            doneTodo.innerHTML = doneTodoNo
            singleTodo.classList.add('done')
            singleTodoInput.setAttribute('readonly' , 'readonly')
        })
    }
}