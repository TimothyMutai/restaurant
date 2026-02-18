function loadContact() {
    const content = document.getElementById('content');
    const div = document.createElement('div');
    const title = document.createElement('h2');
    title.textContent = 'Contact Us';
    const phone = document.createElement('p');
    phone.textContent = 'Phone: (+254700368958)';
    const email = document.createElement('p');
    email.textContent = 'timothymutai004@gmail.com';
    const address = document.createElement('p');
    address.textContent = 'Address: 123 Main Street, Nairobi, Kenya';
    div.appendChild(title);
    div.appendChild(phone);
    div.appendChild(email);
    div.appendChild(address);
    content.appendChild(div);
}
export default loadContact;
