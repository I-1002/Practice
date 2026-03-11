// Wait until DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-course');
    const calcBtn = document.getElementById('calculate-gpa');
    const coursesTable = document.querySelector('#courses-table tbody');
    const resultPara = document.getElementById('gpa-result');

    // add a new row for another course
    addBtn.addEventListener('click', () => {
        const newRow = document.createElement('tr');
        newRow.innerHTML =
            `<td><input type="text" class="course-name" placeholder="Course"></td>` +
            `<td><input type="number" class="credits" min="0" step="0.1"></td>` +
            `<td><select class="grade">` +
                `<option value="">Select</option>` +
                `<option value="4.0">A+</option>` +
                `<option value="4.0">A</option>` +
                `<option value="3.7">A-</option>` +
                `<option value="3.3">B+</option>` +
                `<option value="3.0">B</option>` +
                `<option value="2.7">B-</option>` +
                `<option value="2.3">C+</option>` +
                `<option value="2.0">C</option>` +
                `<option value="1.7">C-</option>` +
            `</select></td>`;
        coursesTable.appendChild(newRow);
    });

    // calculate GPA
    calcBtn.addEventListener('click', () => {
        const creditInputs = document.querySelectorAll('.credits');
        const gradeInputs = document.querySelectorAll('.grade');
        const nameInputs = document.querySelectorAll('.course-name');

        let totalCredits = 0;
        let totalPoints = 0;

        for (let i = 0; i < creditInputs.length; i++) {
            const credits = parseFloat(creditInputs[i].value);
            const grade = parseFloat(gradeInputs[i].value);
            const name = nameInputs[i].value.trim();

            if (isNaN(credits) || isNaN(grade) || name === '') {
                continue; // skip incomplete rows
            }
            totalCredits += credits;
            totalPoints += credits * grade;
        }

        if (totalCredits === 0) {
            resultPara.textContent = 'Please enter at least one course with name, credits and grade.';
            return;
        }

        const gpa = totalPoints / totalCredits;
        resultPara.textContent = `Overall GPA: ${gpa.toFixed(2)}`;
    });

    // navigation behavior
    const navLinks = document.querySelectorAll('.navbar a[data-target]');
    const sections = document.querySelectorAll('.content-section');

    // date/day counter
    const dateDisplay = document.getElementById('date-display');
    function updateDate() {
        const now = new Date();
        const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
        const dayName = days[now.getDay()];
        const dateStr = now.toLocaleDateString();
        dateDisplay.textContent = `${dayName}, ${dateStr}`;
    }
    updateDate();

    // day counter
    const dayBtn = document.getElementById('day-counter-btn');
    const dayCountSpan = document.getElementById('day-count');
    let dayCount = 0;
    dayBtn.addEventListener('click', () => {
        dayCount += 1;
        dayCountSpan.textContent = dayCount;
    });

    function showSection(id) {
        sections.forEach(sec => {
            sec.style.display = sec.id === id ? '' : 'none';
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            if (target) showSection(target);
        });
    });

    // Optionally show initial section based on hash or default
    const initial = window.location.hash.replace('#', '') || 'home';
    showSection(initial);

    // Pomodoro timer
    const startBtn = document.getElementById('start-timer');
    const resetBtn = document.getElementById('reset-timer');
    const display = document.getElementById('timer-display');
    const bell = document.getElementById('bell-sound');

    let timerInterval = null;
    let remainingSeconds = 25 * 60; // defaults to 25 minutes
    const customInput = document.getElementById('custom-minutes');
    const setTimeBtn = document.getElementById('set-time');

    setTimeBtn.addEventListener('click', () => {
        const mins = parseInt(customInput.value, 10);
        if (!isNaN(mins) && mins > 0) {
            remainingSeconds = mins * 60;
            updateDisplay();
        }
    });

    function updateDisplay() {
        const mins = Math.floor(remainingSeconds / 60);
        const secs = remainingSeconds % 60;
        display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function startTimer() {
        if (timerInterval) return; // already running
        timerInterval = setInterval(() => {
            if (remainingSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                bell.play().catch(() => alert('Time is up!'));
                return;
            }
            remainingSeconds -= 1;
            updateDisplay();
        }, 1000);
    }

    function resetTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
        remainingSeconds = 25 * 60;
        updateDisplay();
    }

    startBtn.addEventListener('click', startTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Schedule -> to-do and timetable
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo');
    const todoList = document.getElementById('todo-list');

    function createTodoItem(text) {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        const label = document.createElement('label');
        label.textContent = text;
        checkbox.addEventListener('change', () => {
            li.classList.toggle('completed', checkbox.checked);
        });
        li.appendChild(checkbox);
        li.appendChild(label);
        return li;
    }

    addTodoBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (text === '') return;
        todoList.appendChild(createTodoItem(text));
        todoInput.value = '';
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodoBtn.click();
        }
    });

    const timetableBody = document.querySelector('#timetable-table tbody');
    const addTimetableRowBtn = document.getElementById('add-timetable-row');

    addTimetableRowBtn.addEventListener('click', () => {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td><input type="text" class="day" placeholder="Day"></td>' +
            '<td><input type="text" class="time" placeholder="Time"></td>' +
            '<td><input type="text" class="activity" placeholder="Activity"></td>';
        timetableBody.appendChild(tr);
    });

    // Upcoming events sidebar
    const addEventBtn = document.getElementById('add-event');
    const eventInput = document.getElementById('event-text');
    const eventsList = document.getElementById('events-list');

    addEventBtn.addEventListener('click', () => {
        const text = eventInput.value.trim();
        if (!text) return;
        // remove placeholder message if present
        if (eventsList.children.length === 1 && eventsList.children[0].textContent === 'No events yet.') {
            eventsList.innerHTML = '';
        }
        const li = document.createElement('li');
        li.textContent = text;
        eventsList.appendChild(li);
        eventInput.value = '';
    });

    eventInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addEventBtn.click();
    });
});