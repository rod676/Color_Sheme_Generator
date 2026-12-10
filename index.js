const colorBtn = document.getElementById('colorBtn')
const seedColor = document.getElementById('seedColor')
const modechoice = document.getElementById('mode')

function getColorscheme(){
    const hex = seedColor.value.replace('#', '')
    const mode = modechoice.value
    
     fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(scheme => {
            console.log(scheme)
            let html = ''

            for (const color of scheme.colors) {
                html += `
                    <div class="color-column" style="background-color: ${color.hex.value}">

                    <p class="color-hex">${color.hex.value}</p>
                    </div>
                    
                `
            }

            document.getElementById('displayCol').innerHTML = html
        })
}

colorBtn.addEventListener('click', () => {
    

   getColorscheme()
        
})