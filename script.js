const tabsBtns = document.querySelectorAll(".tabs__nuv button");
// console.log(tabsBtns);
const tabsItems = document.querySelectorAll('.tabs__item');
// console.log(tabsItems);


// Функция скрывает табы и убирает active у кнопок

function hideTabs(){
    tabsItems.forEach(item => item.classList.add('hide'));
    tabsBtns.forEach(item => item.classList.remove("active"));
}

// Функция переданный номер таба денлает соответсвующую ему кнопку активной.
function showTab(index){
    tabsItems[index].classList.remove("hide");
    tabsBtns[index].classList.add('active');
}

hideTabs();
showTab(1);


tabsBtns.forEach((btn, index) => btn.addEventListener("click", () => {
    hideTabs();
    showTab(index);
}))



// Anchors

const Anchors = document.querySelectorAll(".header__nav a");
// console.log(Anchors);

Anchors.forEach(anc => {
    anc.addEventListener('click', function(event){
        event.preventDefault();

        const id = anc.getAttribute('href');

        const elem = document.querySelector(id);

        window.scroll({
            top: elem.offsetTop - 74,
            behavior:'smooth'
        });
    });
});

