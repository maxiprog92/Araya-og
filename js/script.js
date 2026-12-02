

let navbar = document.querySelector('#list_nav');
document.querySelector('#menu_hamburguesa').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');

}

