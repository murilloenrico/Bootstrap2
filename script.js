
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))


const toastTrigger = document.getElementById('liveToastBtn')
const toastLiveExample = document.getElementById('liveToast')

if (toastTrigger) {
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample)
    toastTrigger.addEventListener('click', () => {
        toastBootstrap.show()
    })
}


const rangeInput = document.getElementById('range4');
const rangeOutput = document.getElementById('rangeValue');

if(rangeInput && rangeOutput){
    rangeOutput.textContent = rangeInput.value;
    rangeInput.addEventListener('input', function() {
        rangeOutput.textContent = this.value;
    });
}

let cartCount = 0;
let cartTotal = 0;

const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');

const addCartButtons = document.querySelectorAll('.add-cart');

addCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const price = parseFloat(button.getAttribute('data-price'));
        const name = button.getAttribute('data-name');

        cartCount++;
        cartTotal += price;

        cartCountEl.textContent = cartCount;
        cartTotalEl.textContent = cartTotal.toFixed(2);

        alert(`${name} adicionado ao carrinho!`);
    });
});

const form = document.querySelector('#modalForm form');
const productsContainer = document.querySelector('#scrollspyHeading2 + .row');

form.addEventListener('submit', function(e){
    e.preventDefault(); 

    const name = document.getElementById('produtoNome').value;
    const price = parseFloat(form.querySelector('input[type="number"]').value);
    const category = form.querySelector('select').value;

    if(!name || !price) {
        alert("Preencha o nome e o preço do produto!");
        return;
    }

    const card = document.createElement('div');
    card.classList.add('card','m-2');
    card.style.width = "18rem";
    card.innerHTML = `
        <img src="img/default.webp" class="card-img-top" alt="${name}">
        <div class="card-body">
            <h5 class="card-title">${name}</h5>
            <p class="card-text">Categoria: ${category}</p>
            <p><strong>Preço: R$ ${price.toFixed(2)}</strong></p>
            <button class="btn btn-success add-cart" data-name="${name}" data-price="${price}">Adicionar ao Carrinho</button>
        </div>
    `;
    productsContainer.appendChild(card);

    card.querySelector('.add-cart').addEventListener('click', () => {
        cartCount++;
        cartTotal += price;

        cartCountEl.textContent = cartCount;
        cartTotalEl.textContent = cartTotal.toFixed(2);

        alert(`${name} adicionado ao carrinho!`);
    });

    const modal = bootstrap.Modal.getInstance(document.getElementById('modalForm'));
    modal.hide();

    form.reset();
});
const contactSendBtn = document.getElementById('contactSendBtn');
const contactEmail = document.getElementById('exampleFormControlInput1');
const contactMessage = document.getElementById('exampleFormControlTextarea1');

contactSendBtn.addEventListener('click', (e) => {
    e.preventDefault(); // evita reload
    if(!contactEmail.value || !contactMessage.value){
        alert("Por favor, preencha seu e-mail e sua mensagem!");
        return;
    }
    alert(`Mensagem enviada!\nE-mail: ${contactEmail.value}\nMensagem: ${contactMessage.value}`);
    contactEmail.value = '';
    contactMessage.value = '';
});

