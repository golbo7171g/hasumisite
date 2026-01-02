// 要素を取得
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// --- ▼ データの保存・読み込み機能を追加 ---

// 1. 画面の今の状態をブラウザに保存する関数
function saveData() {
    const tasks = [];
    const lis = todoList.querySelectorAll('li');
    
    lis.forEach(li => {
        tasks.push({
            text: li.querySelector('span').textContent,
            completed: li.classList.contains('completed')
        });
    });

    // 配列をJSON文字列に変換して保存
    localStorage.setItem('myTodos', JSON.stringify(tasks));
}

// 2. ブラウザからデータを読み込んで画面を作る関数
function loadData() {
    const data = localStorage.getItem('myTodos');
    if (data) {
        const tasks = JSON.parse(data);
        tasks.forEach(task => {
            createListElement(task.text, task.completed);
        });
    }
}

// --- ▲ ここまで追加 ---


// タスクを追加する関数（処理を少し整理しました）
function addTask() {
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('タスクを入力してください');
        return;
    }

    createListElement(taskText, false); // 要素作成
    saveData(); // ★保存を実行

    input.value = '';
}

// 画面にli要素を作るだけの関数（読み込み時と追加時で共通化するため分離）
function createListElement(text, isCompleted) {
    const li = document.createElement('li');
    if (isCompleted) {
        li.classList.add('completed');
    }

    const span = document.createElement('span');
    span.textContent = text;
    li.appendChild(span);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    deleteBtn.className = 'delete-btn';
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
}

// イベントリスナーの設定

addBtn.addEventListener('click', addTask);

input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

todoList.addEventListener('click', function(e) {
    const target = e.target;
    const li = target.closest('li');

    if (target.classList.contains('delete-btn')) {
        li.remove();
        saveData(); // ★削除したあとに保存
    } 
    else if (li) {
        li.classList.toggle('completed');
        saveData(); // ★完了状態を変えたあとに保存
    }
});

// ページを開いた瞬間にデータを読み込む
document.addEventListener('DOMContentLoaded', loadData);