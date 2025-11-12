$(".m_menu").hide();
/*
toggle 메서드
1. slideToggle() ---> slideUp/slideDown 교차로 수행됨
2. fadeToggle() ---> fadeIn/fadeOut 교차로 수행됨
3. toggle() ---> show/hide 교차로 수행됨
4. toggleClass("클래스명")  --> addClass()/remobeClass 교차로 수행됨
*/

$(".m_btn").click(function(){
    $(".m_menu").slideToggle();
})


const counters = document.querySelectorAll('.count');

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const speed = 200; // 낮추면 느려짐
        const inc = target / speed;

        if(count < target){
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 10);
        } else {
            counter.innerText = target;
        }
    }
    updateCount();
});
