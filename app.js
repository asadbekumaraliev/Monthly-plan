 const list = document.getElementById('list');
  const input = document.getElementById('taskInput');

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') addTask();
  });

  function flash(type) {
    document.body.classList.remove('win','fail');
    document.body.classList.add(type);
    setTimeout(() => document.body.classList.remove(type), 700);
  }

  function addTask() {
    if (!input.value.trim()) return;

    const li = document.createElement('li');

      const row = document.createElement('div');
      row.className = 'task-row';

    const text = document.createElement('div');
    text.className = 'task-text';
    text.textContent = input.value;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = '✖';
    del.onclick = () => li.remove();

    row.append(text, del);

    const status = document.createElement('div');
    status.className = 'status';

    const actions = document.createElement('div');
    actions.className = 'actions';

    const okBtn = document.createElement('button');
    okBtn.className = 'ok';
    okBtn.textContent = '✅ Bajardim';
    okBtn.onclick = () => {
      li.classList.add('done');
      li.classList.remove('failed');
      status.textContent = '🏆 G‘alaba! Yana bir vazifa yakunlandi.';
      flash('win');
      winSound.currentTime = 0; winSound.play();
    };

    const noBtn = document.createElement('button');
    noBtn.className = 'no';
    noBtn.textContent = '❎ Bajarmadim';
    noBtn.onclick = () => {
      li.classList.add('failed');
      li.classList.remove('done');
      status.textContent = '💡 Harakat davom etadi. Qayta urinib ko‘r.';
      flash('fail');
      failSound.currentTime = 0; failSound.play();
    };

    actions.append(okBtn, noBtn);
    li.append(row, actions, status);
    list.appendChild(li);

    input.value = '';
  }

  function clearDone() {
    document.querySelectorAll('.done').forEach(el => el.remove());
  }