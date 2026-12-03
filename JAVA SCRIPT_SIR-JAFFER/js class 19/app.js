
var cardParent = document.getElementById('paren-Card');
var input = document.getElementById('input-add');

function todoSave() {

    if (input.value.length < 3) {
        return alert('You must write something');
    }

    var uiCard = `
    <div class="list-Cards">
        <div class="todo-content">
            <h5 class="card-title">${input.value}</h5>

            <div class="todo-buttons">
                <button class="btn btn-primary" onclick="updateNodes(this)">
                    Update
                </button>

                <button class="btn btn-danger" onclick="deleteNodes(this)">
                    Delete
                </button>
            </div>
        </div>
    </div>
    `;

    cardParent.innerHTML += uiCard;
    input.value = '';
}

function deleteNodes(btn) {
    btn.closest('.list-Cards').remove();
}

function deleteAllNdes() {
    cardParent.innerHTML = "";
}

function updateNodes(btn) {
    var heading = btn.parentNode.parentNode.querySelector('h5');

    var update = prompt('Enter your value', heading.innerText);

    if (update !== null && update.length >= 3) {
        heading.innerText = update;
    }
}
