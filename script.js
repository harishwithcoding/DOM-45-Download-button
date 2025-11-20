let inner = document.querySelector(".inner")
let btn = document.querySelector("button")
let h2 = document.querySelector('h2')
let p = document.querySelector('p')
btn.addEventListener('click', function () {
    let a = 0;
    let rndm = Math.floor(Math.random() * 100) + 30
    let download = setInterval(() => {
        // console.log(rndm);

        p.innerHTML = `Downloading the song....`
        a++
        h2.innerHTML = `${a}%`
        inner.style.width = a + '%';
        btn.style.pointerEvents = 'none'
    }, rndm);

    setTimeout(() => {
        p.innerHTML = `Your Song is downloaded in ${rndm / 10} sec.`
        p.style.backgroundColor = "lightseagreen"
        p.style.borderRadius = "50px"
        p.style.color = 'white'
        p.style.padding = "10px 20px"
        clearInterval(download);
        btn.innerHTML = 'Downloaded'
        btn.style.backgroundColor = 'rgb(94 50 220)'
        btn.style.opacity = '0.5'

    }, rndm * 100);
})