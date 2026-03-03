/* ================================
   BELLA NOTTE - Shopping Cart
   ================================ */

let cart = [];

document.addEventListener('DOMContentLoaded', function () {
    initCart();
});

function initCart() {
    // Lägg till knappfunktionalitet
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function () {
            const item = this.getAttribute('data-item');
            const price = parseInt(this.getAttribute('data-price'));
            addToCart(item, price);
        });
    });

    // Hantera leveranstyp
    const deliveryRadios = document.querySelectorAll('input[name="delivery-type"]');
    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', function () {
            updateDelivery();
            const addressGroup = document.getElementById('addressGroup');
            if (this.value === 'delivery') {
                addressGroup.style.display = 'block';
                document.getElementById('order-address').required = true;
            } else {
                addressGroup.style.display = 'none';
                document.getElementById('order-address').required = false;
            }
        });
    });

    // Hantera formulär inlämning
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            submitOrder();
        });
    }

    // Ladda sparad varukorg
    loadCart();
}

function addToCart(item, price) {
    const existingItem = cart.find(cartItem => cartItem.item === item);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ item, price, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    showNotification(`${item} lagd till i varukorg`);
}

function removeFromCart(item) {
    cart = cart.filter(cartItem => cartItem.item !== item);
    saveCart();
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const subtotal = document.getElementById('subtotal');
    const total = document.getElementById('total');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Varukorg är tom</p>';
        subtotal.textContent = '0 kr';
        updateDelivery();
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span class="cart-item-name">${item.item} x${item.quantity}</span>
            <span class="cart-item-price">${item.price * item.quantity} kr</span>
            <button class="cart-item-remove" onclick="removeFromCart('${item.item}')">Ta bort</button>
        </div>
    `).join('');

    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotal.textContent = subtotalAmount + ' kr';

    updateDelivery();
}

function updateDelivery() {
    const delivery = document.getElementById('delivery');
    const total = document.getElementById('total');
    const deliveryType = document.querySelector('input[name="delivery-type"]:checked');

    let deliveryFee = 0;
    if (deliveryType && deliveryType.value === 'delivery') {
        deliveryFee = 49; // Leveransavgift
    }

    delivery.textContent = deliveryFee + ' kr';

    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalAmount = subtotalAmount + deliveryFee;
    total.textContent = totalAmount + ' kr';
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

function submitOrder() {
    if (cart.length === 0) {
        showNotification('Varukorg är tom', 'error');
        return;
    }

    const name = document.getElementById('order-name').value.trim();
    const email = document.getElementById('order-email').value.trim();
    const phone = document.getElementById('order-phone').value.trim();
    const address = document.getElementById('order-address').value.trim();
    const deliveryType = document.querySelector('input[name="delivery-type"]:checked').value;
    const comment = document.getElementById('order-comment').value.trim();

    // Validera
    if (!name || !email || !phone) {
        showNotification('Fyll i alla obligatoriska fält', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('Ogiltig e-postadress', 'error');
        return;
    }

    if (deliveryType === 'delivery' && !address) {
        showNotification('Ange leveransadress', 'error');
        return;
    }

    // Skapa orderbekräftelse
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = deliveryType === 'delivery' ? 49 : 0;
    const totalAmount = subtotalAmount + deliveryFee;

    const orderData = {
        items: cart,
        customer: {
            name,
            email,
            phone,
            address: deliveryType === 'delivery' ? address : 'Hämtning',
            comment
        },
        totals: {
            subtotal: subtotalAmount,
            delivery: deliveryFee,
            total: totalAmount
        },
        timestamp: new Date().toISOString(),
        deliveryType
    };

    // Spara order
    localStorage.setItem('lastOrder', JSON.stringify(orderData));

    // Visa bekräftelse
    showOrderConfirmation(orderData);
}

function showOrderConfirmation(orderData) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        background-color: white;
        padding: 2rem;
        border-radius: 8px;
        max-width: 600px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        max-height: 80vh;
        overflow-y: auto;
    `;

    const itemsHTML = orderData.items.map(item => `
        <tr>
            <td style="padding: 0.5rem; text-align: left;">${item.item} x${item.quantity}</td>
            <td style="padding: 0.5rem; text-align: right;">${item.price * item.quantity} kr</td>
        </tr>
    `).join('');

    content.innerHTML = `
        <h2 style="color: #43d400; margin-bottom: 1.5rem;">✓ Beställning Bekräftad!</h2>
        <p style="margin-bottom: 1rem;">Tack för din beställning, ${orderData.customer.name}!</p>
        
        <div style="background-color: #b40f0f; padding: 1.5rem; border-radius: 4px; margin-bottom: 1.5rem;">
            <h3 style="color: #333; margin-bottom: 1rem;">Beställningsdetaljer:</h3>
            
            <table style="width: 100%; margin-bottom: 1rem; border-collapse: collapse;">
                <tbody>
                    ${itemsHTML}
                </tbody>
                <tfoot>
                    <tr style="border-top: 2px solid #962525; margin-top: 0.5rem; padding-top: 0.5rem;">
                        <td style="padding: 0.5rem; text-align: left;"><strong>Subtotal</strong></td>
                        <td style="padding: 0.5rem; text-align: right;"><strong>${orderData.totals.subtotal} kr</strong></td>
                    </tr>
                    ${orderData.totals.delivery > 0 ? `
                        <tr>
                            <td style="padding: 0.5rem; text-align: left;"><strong>Leverans</strong></td>
                            <td style="padding: 0.5rem; text-align: right;"><strong>${orderData.totals.delivery} kr</strong></td>
                        </tr>
                    ` : ''}
                    <tr style="background-color: white;">
                        <td style="padding: 0.5rem; text-align: left;"><strong>Total</strong></td>
                        <td style="padding: 0.5rem; text-align: right; color: #00d40b; font-size: 1.2rem;"><strong>${orderData.totals.total} kr</strong></td>
                    </tr>
                </tfoot>
            </table>

            <div style="border-top: 1px solid #e81111; padding-top: 1rem;">
                <p><strong>Leveranstyp:</strong> ${orderData.deliveryType === 'delivery' ? 'Hemkörning' : 'Hämtning'}</p>
                ${orderData.customer.address ? `<p><strong>Adress:</strong> ${orderData.customer.address}</p>` : ''}
                <p><strong>Kontakt:</strong> ${orderData.customer.email}</p>
            </div>
        </div>

        <p style="font-size: 0.9rem; color: #666; margin-bottom: 1.5rem;">
            En orderbekräftelse har skickats till ${orderData.customer.email}. 
            Vi gör din beställning klar och kontaktar dig när den är redo.
        </p>

        <button onclick="location.href='meny.html'" style="
            background-color: #31d400;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            width: 100%;
        ">Fortsätt Handla</button>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    // Rensa varukorg
    cart = [];
    saveCart();
}
