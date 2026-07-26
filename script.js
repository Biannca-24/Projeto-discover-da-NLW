function toggleMode(){
  const html = document.documentElement

  //if(html.classList.contains('light')) {
  //  html.classList.remove('light')
  //} else {
  // html.classList.add('light')
  //}

  html.classList.toggle("light")

  //pegar a tag img
  const img = document.querySelector("#profile img")

  //substituir a imagen
  if (html.classList.contains("light")) {
    // se tiver node, adicione a imagen light
    img.setAttribute('src', './assets/avatar-light.png')
  } else {
    // se tiver sem light node, manter a imagen normal
    img.setAttribute("src", "./assets/avatar.png")
  }
}