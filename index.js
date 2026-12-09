const colorBtn = document.getElementById('colorBtn')
const seedColor = document.getElementById('seedColor')
const modechoice = document.getElementById('mode')

colorBtn.addEventListener('click', () => {
    const hex = seedColor.value.replace('#', '')
    const mode = modechoice.value
    

    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(scheme => {
            console.log(scheme)
            let html = ''

            for (const color of scheme.colors) {
                const classin = color.name.value
                html += `
                    <div class="${classin}" style="background-color: ${color.hex.value}">
                    ${color.hex.value}
                    </div>
                    
                `
            }

            document.getElementById('displayCol').innerHTML = html
        })
        
})