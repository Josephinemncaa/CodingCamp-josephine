// Mengambil data dari penyimpanan browser
let todos = JSON.parse(localStorage.getItem('josephine_data')) || [];

// Menampilkan tanggal hari ini di header
document.getElementById('current-date').innerText = new Date().toLocaleDateString('id-ID', { 
    weekday: 'long', day: 'numeric', month: 'long' 
});

function saveAndRender() {
    localStorage.setItem('josephine_data', JSON.stringify(todos));
    renderTodos();
}

function addTodos() {
    const input = document.getElementById('todo-input');
    const dateInput = document.getElementById('todo-date');

    if (!input.value.trim() || !dateInput.value) {
        alert("Please fill in both the todo and date field!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: input.value.trim(),
        date: dateInput.value,
        completed: false
    };

    todos.push(newTodo);
    input.value = "";
    dateInput.value = "";
    saveAndRender();
}

// Fungsi untuk animasi sebelum status berubah
function toggleWithAnim(id) {
    const element = document.getElementById(`todo-${id}`);
    element.style.opacity = "0";
    element.style.transform = "scale(0.95)";
    
    setTimeout(() => {
        todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveAndRender();
    }, 200);
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveAndRender();
}

function deleteAllTodos() {
    if (confirm("Delete All Todos?")) {
        todos = [];
        saveAndRender();
    }
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');
    const doneList = document.getElementById('done-list');
    const filter = document.getElementById('todo-filter').value;

    todoList.innerHTML = "";
    doneList.innerHTML = "";

    let filtered = todos;
    if (filter === 'pending') filtered = todos.filter(t => !t.completed);
    if (filter === 'completed') filtered = todos.filter(t => t.completed);

    filtered.forEach((item, index) => {
        const li = document.createElement('li');
        li.id = `todo-${item.id}`;
        li.className = `animate-item group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${item.completed ? 'bg-slate-50' : 'bg-white border border-slate-100 shadow-sm hover:shadow-md'}`;
        li.style.animationDelay = `${index * 0.05}s`;

        li.innerHTML = `
            <div class="flex items-center gap-4">
                <input type="checkbox" ${item.completed ? 'checked' : ''} 
                    onchange="toggleWithAnim(${item.id})"
                    class="w-5 h-5 rounded-full accent-indigo-500 cursor-pointer">
                <div>
                    <p class="font-bold text-slate-700 leading-tight ${item.completed ? 'completed-text' : ''}">${item.text}</p>
                    <p class="text-[10px] text-slate-400 font-black uppercase mt-0.5">${item.date}</p>
                </div>
            </div>
            <button onclick="deleteTodo(${item.id})" class="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all font-bold text-xl px-2">
                &times;
            </button>
        `;

        if (item.completed) {
            doneList.appendChild(li);
        } else {
            todoList.appendChild(li);
        }
    });

    // Toggle judul section
    document.getElementById('active-section').classList.toggle('hidden', todoList.children.length === 0);
    document.getElementById('done-section').classList.toggle('hidden', doneList.children.length === 0);

    // Jika benar-benar kosong
    if (todos.length === 0) {
        todoList.parentElement.innerHTML += `<p id="empty-msg" class="text-center text-slate-300 py-10 italic text-sm">No todo today... >0< </p>`;
    } else {
        const msg = document.getElementById('empty-msg');
        if (msg) msg.remove();
    }
}

// Jalankan render saat pertama kali buka
renderTodos();