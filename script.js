const btns = document.querySelectorAll('.lbtn');
const contentItems = document.querySelectorAll('.ritem');
const special_btn=document.querySelector('#to-BK');
special_btn.addEventListener('click', function(){
    window.location.href='https://www.luogu.com.cn';
});
// 2. 给每个按钮绑定点击事件
btns.forEach(btn => {
    btn.addEventListener('click', function() {
        // 第一步：移除所有按钮的active类（取消选中状态）
        btns.forEach(b => b.classList.remove('active'));
        // 第二步：给当前点击的按钮添加active类（标记选中）
        this.classList.add('active');
        // 第三步：获取当前按钮要显示的内容ID（通过data-target属性）
        const targetId = this.getAttribute('data-tag');
        // 第四步：移除所有内容模块的active类（隐藏所有内容）
        contentItems.forEach(item => item.classList.remove('active'));
        // 第五步：显示对应ID的内容模块
        document.getElementById(targetId).classList.add('active');
    });
});